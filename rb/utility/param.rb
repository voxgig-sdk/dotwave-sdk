# Dotwave SDK utility: param
require_relative 'struct/voxgig_struct'
require_relative '../core/helpers'
module DotwaveUtilities
  # @param ctx [DotwaveContext]
  # @param paramdef [Hash{String=>Object}] a ParamDef: one entry of a point's
  #   `args.params`, as the model declares it
  # @option paramdef [String] "name"
  # @option paramdef [String] "orig"
  # @option paramdef [String] "type"
  # @option paramdef [String] "kind"
  # @option paramdef [Boolean] "reqd"
  # @option paramdef [Object] "example" (optional)
  # @return [Object]
  Param = ->(ctx, paramdef) {
    key = paramdef["name"]

    akey = DotwaveUtilities.param_alias(ctx.point, key)
    if ctx.spec && !akey.empty? &&
       DotwaveStruct.getprop(ctx.reqmatch, key).nil? && DotwaveStruct.getprop(ctx.match, key).nil?
      ctx.spec.alias_map[akey] = key
    end

    DotwaveUtilities.param_value(ctx, ctx.point, key)
  }

  # The name a point gives a parameter in the call, if it renames it.
  # @param point [Hash, nil]
  # @param key [String]
  # @return [String]
  def self.param_alias(point, key)
    return "" unless point
    alias_map = DotwaveHelpers.to_map(DotwaveStruct.getprop(point, "alias"))
    ak = alias_map ? DotwaveStruct.getprop(alias_map, key) : nil
    ak.is_a?(String) ? ak : ""
  end

  # The value the call or its entity gives a point's parameter, under its name
  # or the point's alias for it, else the client's default for a declared one.
  # @param ctx [DotwaveContext]
  # @param point [Hash, nil]
  # @param key [String]
  # @return [Object]
  def self.param_value(ctx, point, key)
    akey = param_alias(point, key)

    val = DotwaveStruct.getprop(ctx.reqmatch, key)
    val = DotwaveStruct.getprop(ctx.match, key) if val.nil?
    val = DotwaveStruct.getprop(ctx.reqmatch, akey) if val.nil? && !akey.empty?
    val = DotwaveStruct.getprop(ctx.reqdata, key) if val.nil?
    val = DotwaveStruct.getprop(ctx.data, key) if val.nil?

    if val.nil? && !akey.empty?
      val = DotwaveStruct.getprop(ctx.reqdata, akey)
      val = DotwaveStruct.getprop(ctx.data, akey) if val.nil?
    end

    if val.nil? && point
      pl = DotwaveStruct.getpath(point, "args.params")
      pd = pl.is_a?(Array) ? pl.find { |p| key == DotwaveStruct.getprop(p, "name") } : nil
      val = param_default(ctx, key, DotwaveStruct.getprop(pd, "orig")) if pd
    end

    val
  end

  # The client's params option for a parameter, under the model's name for it,
  # else the API's.
  # @param ctx [DotwaveContext]
  # @param name [String]
  # @param orig [String, nil]
  # @return [Object]
  def self.param_default(ctx, name, orig = nil)
    params = DotwaveStruct.getprop(ctx.options, "params")

    val = DotwaveStruct.getprop(params, name)
    val = DotwaveStruct.getprop(params, orig) if val.nil? && orig.is_a?(String) && !orig.empty?

    val
  end

  # The model's names for each name the API gives a path parameter, sorted,
  # from every point the config declares. Derived once per config.
  # @param config [Hash, nil]
  # @return [Hash{String=>Array<String>}]
  def self.model_names(config)
    memo = @model_names_memo
    return memo[1] if !config.nil? && memo && memo[0].equal?(config)

    found = {}
    entities = DotwaveStruct.getprop(config, "entity")
    (entities.is_a?(Hash) ? entities.values : []).each do |entity|
      ops = DotwaveStruct.getprop(entity, "op")
      (ops.is_a?(Hash) ? ops.values : []).each do |op|
        points = DotwaveStruct.getprop(op, "points")
        (points.is_a?(Array) ? points : []).each do |point|
          pl = DotwaveStruct.getpath(point, "args.params")
          (pl.is_a?(Array) ? pl : []).each do |pd|
            name = DotwaveStruct.getprop(pd, "name")
            orig = DotwaveStruct.getprop(pd, "orig")
            next unless name.is_a?(String) && !name.empty? && orig.is_a?(String) && !orig.empty?
            (found[orig] ||= {})[name] = true
          end
        end
      end
    end

    names = found.transform_values { |named| named.keys.sort }
    @model_names_memo = [config, names].freeze
    names
  end

  # The client's params option for a placeholder of a direct call's path,
  # which has no point to name its parameter: under the first model name the
  # API's name stands for, in sorted order, that the option holds, else the
  # API's.
  # @param ctx [DotwaveContext]
  # @param name [String]
  # @return [Object]
  def self.direct_default(ctx, name)
    (model_names(ctx.config)[name] || []).each do |model|
      val = param_default(ctx, model)
      return val unless val.nil?
    end
    param_default(ctx, name)
  end

  # A direct call's path parameters: the call's own, and the client's params
  # option for each other placeholder its path names.
  # @param ctx [DotwaveContext]
  # @param path [String]
  # @param params [Hash, nil]
  # @return [Hash]
  def self.direct_params(ctx, path, params)
    out = (params || {}).dup

    path.to_s.scan(/\{([^{}\/]+)\}/).each do |(name)|
      next unless out[name].nil?
      val = direct_default(ctx, name)
      out[name] = val unless val.nil?
    end

    out
  end

  # The arguments a point declares in one location, query or header, each
  # with the name it travels under and the value this call passes in its
  # match or else its data. Unlike a path parameter, the entity's stored match
  # and data never supply one.
  # @param ctx [DotwaveContext]
  # @param kind [String]
  # @return [Array<Array(String, String, Object)>]
  def self.call_args(ctx, kind)
    defs = ctx.point ? DotwaveStruct.getpath(ctx.point, "args.#{kind}") : nil
    return [] unless defs.is_a?(Array)
    defs.each_with_object([]) do |ad, out|
      name = DotwaveStruct.getprop(ad, "name")
      next unless name.is_a?(String) && !name.empty?
      wire = DotwaveStruct.getprop(ad, "orig")
      wire = name unless wire.is_a?(String) && !wire.empty?
      val = DotwaveStruct.getprop(ctx.reqmatch || {}, name)
      val = DotwaveStruct.getprop(ctx.reqdata || {}, name) if val.nil?
      out << [name, wire, val]
    end
  end
end
