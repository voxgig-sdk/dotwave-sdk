# Dotwave SDK utility: prepare_auth
require_relative 'struct/voxgig_struct'
require_relative 'param'
module DotwaveUtilities
  HEADER_AUTH = "x-api-key"
  OPTION_APIKEY = "apikey"
  NOT_FOUND = "__NOTFOUND__"

  # A header the caller set under the scheme's name in another case is not
  # cleared, and goes out.
  def self.own_spelled?(headers, options)
    own_name = DotwaveStruct.getpath(options, "auth.name")
    named = [HEADER_AUTH]
    named << own_name.downcase if own_name.is_a?(String) && !own_name.empty?
    headers.is_a?(Hash) && headers.keys.any? { |key| named.include?(key.to_s.downcase) }
  end

  def self.credential_mark(ctx, options, sent)
    return unless ctx.respond_to?(:out) && ctx.out.is_a?(Hash)
    return if secrets_active?(options)
    return if !sent && own_spelled?(ctx.spec&.headers, options)
    if sent
      ctx.out["credential"] = { "sent" => true }
      return
    end
    needs = DotwaveStruct.getpath(options, "__derived__.scheme.needs")
    needs = DotwaveStruct.getprop(ctx.config, "needs") unless needs.is_a?(Array)
    needs = needs.is_a?(Array) ? needs.dup : []
    unset = needs.reject { |need| options[need].is_a?(String) && !options[need].empty? }
    ctx.out["credential"] = { "sent" => false, "off" => options["auth"].nil?,
                              "needs" => needs, "unset" => unset }
  end

  # @param ctx [DotwaveContext]
  # @return [Array(DotwaveSpec, nil), Array(nil, DotwaveError)]
  PrepareAuth = ->(ctx) {
    spec = ctx.spec
    return nil, ctx.make_error("auth_no_spec", "Expected context spec property to be defined.") unless spec

    headers = spec.headers
    options = ctx.client.options_map

    # A call passing the credential header as an argument its operation
    # declares sends that value, under the declared or the run-time name.
    own_name = DotwaveStruct.getpath(options, "auth.name")
    named = [HEADER_AUTH]
    named << own_name.downcase if own_name.is_a?(String)
    own = DotwaveUtilities.call_args(ctx, "header")
      .select { |a| !a[2].nil? && named.include?(a[1].downcase) }
    unless own.empty?
      # A redirect to another origin drops what the registry knows.
      own.each { |a| ctx.utility.clean_add.call(ctx, DotwaveStruct.stringify(a[2])) }
      DotwaveUtilities.credential_mark(ctx, options, true)
      return spec, nil
    end

    # Public APIs that need no auth omit the options.auth block entirely.
    if options["auth"].nil?
      headers.delete(HEADER_AUTH)
      DotwaveUtilities.credential_mark(ctx, options, false)
      return spec, nil
    end

    # The client's auth.name option, when set, replaces the name the API declares.
    auth_name = DotwaveStruct.getpath(options, "auth.name")
    name = auth_name.is_a?(String) && !auth_name.empty? ? auth_name.downcase : HEADER_AUTH

    # A credential left under the declared name would travel beside the renamed one.
    headers.delete(HEADER_AUTH) unless name == HEADER_AUTH

    # The secrets feature holds what it resolved or bought; the options hold what the caller set.
    features = ctx.client.respond_to?(:features) ? Array(ctx.client.features) : []
    secrets = features.find { |f| f.respond_to?(:credential) && f.get_name == "secrets" }
    held = secrets&.credential
    apikey = held.is_a?(String) && !held.empty? ? held :
      DotwaveStruct.getprop(options, OPTION_APIKEY, NOT_FOUND)

    sent = !(apikey.nil? || (apikey.is_a?(String) && (apikey == NOT_FOUND || apikey == "")))
    if sent
      auth_prefix = DotwaveStruct.getpath(options, "auth.prefix") || ""
      apikey_val = apikey.is_a?(String) ? apikey : ""
      # Empty prefix (raw apiKey credential) must not add a leading space.
      headers[name] =
        auth_prefix.empty? ? apikey_val : "#{auth_prefix} #{apikey_val}"
    else
      headers.delete(name)
    end

    DotwaveUtilities.credential_mark(ctx, options, sent)
    return spec, nil
  }
end
