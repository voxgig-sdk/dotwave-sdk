<?php
declare(strict_types=1);

// Typed models for the Dotwave SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
//
// These are documentation-grade value objects (PHP 8 typed properties),
// registered on the composer classmap autoload. The SDK boundary exchanges
// assoc-arrays; these classes name the shapes for tooling and typed callers.

/** ClientSecret entity data model. */
class ClientSecret
{
    public ?array $expires_after = null;
    public int $expires_at;
    public ?array $metadata = null;
    public array $session;
    public string $value;
}

/** Request payload for ClientSecret#create. */
class ClientSecretCreateData
{
    public ?array $expires_after = null;
    public ?array $metadata = null;
    public ?array $session = null;
}

/** Completion entity data model. */
class Completion
{
    public ?int $max_tokens = null;
    public array $messages;
    public string $model;
    public bool $stream;
    public mixed $stream_options = null;
    public mixed $tool_choice = null;
    public mixed $tools = null;
}

/** Request payload for Completion#create. */
class CompletionCreateData
{
    public ?int $max_tokens = null;
    public array $messages;
    public string $model;
    public bool $stream;
    public mixed $stream_options = null;
    public mixed $tool_choice = null;
    public mixed $tools = null;
}

/** Model entity data model. */
class Model
{
}

/** Request payload for Model#list. */
class ModelListMatch
{
}

/** NormalizedMeterEvent entity data model. */
class NormalizedMeterEvent
{
}

/** Request payload for NormalizedMeterEvent#load. */
class NormalizedMeterEventLoadMatch
{
    public mixed $from = null;
    public mixed $to = null;
}

/** Openapi entity data model. */
class Openapi
{
}

/** Request payload for Openapi#load. */
class OpenapiLoadMatch
{
}

/** Project entity data model. */
class Project
{
    public string $account_id;
    public float $current_month_spend_usd;
    public array $enabled_models;
    public string $id;
    public array $limits;
    public string $name;
    public string $object;
}

/** Request payload for Project#load. */
class ProjectLoadMatch
{
    public ?string $account_id = null;
    public ?float $current_month_spend_usd = null;
    public ?array $enabled_models = null;
    public ?string $id = null;
    public ?array $limits = null;
    public ?string $name = null;
    public ?string $object = null;
}

/** Session entity data model. */
class Session
{
    public mixed $admitted_at;
    public mixed $close_reason;
    public mixed $closed_at;
    public array $configuration;
    public mixed $connected_at;
    public int $created_at;
    public int $expires_at;
    public string $id;
    public array $metadata;
    public string $model;
    public string $object;
    public string $pool;
    public string $project_id;
    public string $region;
    public string $status;
    public array $usage;
}

/** Request payload for Session#load. */
class SessionLoadMatch
{
    public string $id;
}

/** Request payload for Session#list. */
class SessionListMatch
{
    public mixed $cursor = null;
    public mixed $from = null;
    public mixed $status = null;
    public mixed $to = null;
}

/** Request payload for Session#remove. */
class SessionRemoveMatch
{
    public string $id;
}

/** Usage entity data model. */
class Usage
{
    public float $cost_usd;
    public string $key;
    public array $usage;
}

/** Request payload for Usage#load. */
class UsageLoadMatch
{
    public mixed $from = null;
    public mixed $to = null;
}

/** Request payload for Usage#list. */
class UsageListMatch
{
    public mixed $from = null;
    public ?string $group_by = null;
    public mixed $to = null;
}

