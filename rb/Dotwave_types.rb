# frozen_string_literal: true

# Typed models for the Dotwave SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
# params (op.<name>.points[].g.params[]). Member types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Ruby types are unenforced; these YARD
# annotations document the shapes. Do not edit by hand.

module Dotwave
  # ClientSecret entity data model.
  #
  # @!attribute [rw] expires_after
  #   @return [Hash, nil]
  #
  # @!attribute [rw] expires_at
  #   @return [Integer]
  #
  # @!attribute [rw] metadata
  #   @return [Hash, nil]
  #
  # @!attribute [rw] session
  #   @return [Hash]
  #
  # @!attribute [rw] value
  #   @return [String]
  ClientSecret = Struct.new(
    :expires_after,
    :expires_at,
    :metadata,
    :session,
    :value,
    keyword_init: true
  )

  # Request payload for ClientSecret#create.
  #
  # @!attribute [rw] expires_after
  #   @return [Hash, nil]
  #
  # @!attribute [rw] metadata
  #   @return [Hash, nil]
  #
  # @!attribute [rw] session
  #   @return [Hash, nil]
  ClientSecretCreateData = Struct.new(
    :expires_after,
    :metadata,
    :session,
    keyword_init: true
  )

  # Completion entity data model.
  #
  # @!attribute [rw] max_tokens
  #   @return [Integer, nil]
  #
  # @!attribute [rw] messages
  #   @return [Array]
  #
  # @!attribute [rw] model
  #   @return [String]
  #
  # @!attribute [rw] stream
  #   @return [Boolean]
  #
  # @!attribute [rw] stream_options
  #   @return [Object, nil]
  #
  # @!attribute [rw] tool_choice
  #   @return [Object, nil]
  #
  # @!attribute [rw] tools
  #   @return [Object, nil]
  Completion = Struct.new(
    :max_tokens,
    :messages,
    :model,
    :stream,
    :stream_options,
    :tool_choice,
    :tools,
    keyword_init: true
  )

  # Request payload for Completion#create.
  #
  # @!attribute [rw] max_tokens
  #   @return [Integer, nil]
  #
  # @!attribute [rw] messages
  #   @return [Array]
  #
  # @!attribute [rw] model
  #   @return [String]
  #
  # @!attribute [rw] stream
  #   @return [Boolean]
  #
  # @!attribute [rw] stream_options
  #   @return [Object, nil]
  #
  # @!attribute [rw] tool_choice
  #   @return [Object, nil]
  #
  # @!attribute [rw] tools
  #   @return [Object, nil]
  CompletionCreateData = Struct.new(
    :max_tokens,
    :messages,
    :model,
    :stream,
    :stream_options,
    :tool_choice,
    :tools,
    keyword_init: true
  )

  # Model entity data model.
  class Model
  end

  # Request payload for Model#list.
  class ModelListMatch
  end

  # NormalizedMeterEvent entity data model.
  class NormalizedMeterEvent
  end

  # Request payload for NormalizedMeterEvent#load.
  #
  # @!attribute [rw] from
  #   @return [Object, nil]
  #
  # @!attribute [rw] to
  #   @return [Object, nil]
  NormalizedMeterEventLoadMatch = Struct.new(
    :from,
    :to,
    keyword_init: true
  )

  # Openapi entity data model.
  class Openapi
  end

  # Request payload for Openapi#load.
  class OpenapiLoadMatch
  end

  # Project entity data model.
  #
  # @!attribute [rw] account_id
  #   @return [String]
  #
  # @!attribute [rw] current_month_spend_usd
  #   @return [Float]
  #
  # @!attribute [rw] enabled_models
  #   @return [Array]
  #
  # @!attribute [rw] id
  #   @return [String]
  #
  # @!attribute [rw] limits
  #   @return [Hash]
  #
  # @!attribute [rw] name
  #   @return [String]
  #
  # @!attribute [rw] object
  #   @return [String]
  Project = Struct.new(
    :account_id,
    :current_month_spend_usd,
    :enabled_models,
    :id,
    :limits,
    :name,
    :object,
    keyword_init: true
  )

  # Request payload for Project#load.
  #
  # @!attribute [rw] account_id
  #   @return [String, nil]
  #
  # @!attribute [rw] current_month_spend_usd
  #   @return [Float, nil]
  #
  # @!attribute [rw] enabled_models
  #   @return [Array, nil]
  #
  # @!attribute [rw] id
  #   @return [String, nil]
  #
  # @!attribute [rw] limits
  #   @return [Hash, nil]
  #
  # @!attribute [rw] name
  #   @return [String, nil]
  #
  # @!attribute [rw] object
  #   @return [String, nil]
  ProjectLoadMatch = Struct.new(
    :account_id,
    :current_month_spend_usd,
    :enabled_models,
    :id,
    :limits,
    :name,
    :object,
    keyword_init: true
  )

  # Session entity data model.
  #
  # @!attribute [rw] admitted_at
  #   @return [Object]
  #
  # @!attribute [rw] close_reason
  #   @return [Object]
  #
  # @!attribute [rw] closed_at
  #   @return [Object]
  #
  # @!attribute [rw] configuration
  #   @return [Hash]
  #
  # @!attribute [rw] connected_at
  #   @return [Object]
  #
  # @!attribute [rw] created_at
  #   @return [Integer]
  #
  # @!attribute [rw] expires_at
  #   @return [Integer]
  #
  # @!attribute [rw] id
  #   @return [String]
  #
  # @!attribute [rw] metadata
  #   @return [Hash]
  #
  # @!attribute [rw] model
  #   @return [String]
  #
  # @!attribute [rw] object
  #   @return [String]
  #
  # @!attribute [rw] pool
  #   @return [String]
  #
  # @!attribute [rw] project_id
  #   @return [String]
  #
  # @!attribute [rw] region
  #   @return [String]
  #
  # @!attribute [rw] status
  #   @return [String]
  #
  # @!attribute [rw] usage
  #   @return [Hash]
  Session = Struct.new(
    :admitted_at,
    :close_reason,
    :closed_at,
    :configuration,
    :connected_at,
    :created_at,
    :expires_at,
    :id,
    :metadata,
    :model,
    :object,
    :pool,
    :project_id,
    :region,
    :status,
    :usage,
    keyword_init: true
  )

  # Request payload for Session#load.
  #
  # @!attribute [rw] id
  #   @return [String]
  SessionLoadMatch = Struct.new(
    :id,
    keyword_init: true
  )

  # Request payload for Session#list.
  #
  # @!attribute [rw] cursor
  #   @return [Object, nil]
  #
  # @!attribute [rw] from
  #   @return [Object, nil]
  #
  # @!attribute [rw] status
  #   @return [Object, nil]
  #
  # @!attribute [rw] to
  #   @return [Object, nil]
  SessionListMatch = Struct.new(
    :cursor,
    :from,
    :status,
    :to,
    keyword_init: true
  )

  # Request payload for Session#remove.
  #
  # @!attribute [rw] id
  #   @return [String]
  SessionRemoveMatch = Struct.new(
    :id,
    keyword_init: true
  )

  # Usage entity data model.
  #
  # @!attribute [rw] cost_usd
  #   @return [Float]
  #
  # @!attribute [rw] key
  #   @return [String]
  #
  # @!attribute [rw] usage
  #   @return [Hash]
  Usage = Struct.new(
    :cost_usd,
    :key,
    :usage,
    keyword_init: true
  )

  # Request payload for Usage#load.
  #
  # @!attribute [rw] from
  #   @return [Object, nil]
  #
  # @!attribute [rw] to
  #   @return [Object, nil]
  UsageLoadMatch = Struct.new(
    :from,
    :to,
    keyword_init: true
  )

  # Request payload for Usage#list.
  #
  # @!attribute [rw] from
  #   @return [Object, nil]
  #
  # @!attribute [rw] group_by
  #   @return [String, nil]
  #
  # @!attribute [rw] to
  #   @return [Object, nil]
  UsageListMatch = Struct.new(
    :from,
    :group_by,
    :to,
    keyword_init: true
  )

end
