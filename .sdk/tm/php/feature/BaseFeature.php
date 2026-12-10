<?php
declare(strict_types=1);

// Dotwave SDK base feature

class DotwaveBaseFeature
{
    public string $version;
    public string $name;
    public bool $active;

    // Positions this feature when added via the client `extend` option:
    // "__before__" / "__after__" / "__replace__" name an already-added
    // feature (mirrors the ts feature `_options`). Declared so setting it
    // on an extension instance avoids the dynamic-property deprecation.
    public ?array $_options = null;

    public function __construct()
    {
        $this->version = '0.0.1';
        $this->name = 'base';
        $this->active = true;
    }

    public function get_version(): string { return $this->version; }
    public function get_name(): string { return $this->name; }
    public function get_active(): bool { return $this->active; }

    public function init(DotwaveContext $ctx, array $options): void {}

    // Waits $ms as $sleep would, polling the call's signal; true when it
    // cancelled.
    protected function _wait(mixed $ms, mixed $sleep, array $fetchdef): bool
    {
        $signal = $fetchdef['signal'] ?? null;
        if (DotwaveControl::cancelled($signal)) {
            return true;
        }
        if (!is_numeric($ms) || $ms <= 0) {
            return false;
        }
        if (is_callable($sleep)) {
            $sleep($ms);
        } else {
            $end = microtime(true) + $ms / 1000.0;
            while (!DotwaveControl::cancelled($signal)) {
                $left = $end - microtime(true);
                if ($left <= 0) {
                    break;
                }
                usleep((int)(1000000 * (null === $signal ? $left : min($left, 0.01))));
            }
        }
        return DotwaveControl::cancelled($signal);
    }

    protected function _aborted(DotwaveContext $ctx): mixed
    {
        return $ctx->make_error('request_aborted', 'request aborted');
    }
    public function PostConstruct(DotwaveContext $ctx): void {}
    public function PostConstructEntity(DotwaveContext $ctx): void {}
    public function SetData(DotwaveContext $ctx): void {}
    public function GetData(DotwaveContext $ctx): void {}
    public function GetMatch(DotwaveContext $ctx): void {}
    public function SetMatch(DotwaveContext $ctx): void {}
    public function PrePoint(DotwaveContext $ctx): void {}
    public function PreSpec(DotwaveContext $ctx): void {}
    public function PreRequest(DotwaveContext $ctx): void {}
    public function PreResponse(DotwaveContext $ctx): void {}
    public function PreResult(DotwaveContext $ctx): void {}
    public function PreDone(DotwaveContext $ctx): void {}
    public function PreUnexpected(DotwaveContext $ctx): void {}
}
