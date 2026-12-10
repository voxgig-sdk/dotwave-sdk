<?php
declare(strict_types=1);

// Dotwave SDK utility: prepare_params

class DotwavePrepareParams
{
    /**
     * @param DotwaveContext $ctx
     * @return array<string, mixed>
     */
    public static function call(DotwaveContext $ctx): array
    {
        $utility = $ctx->utility;
        $point = $ctx->point;
        $params = [];
        if ($point) {
            $args = \Voxgig\Struct\Struct::getprop($point, 'args');
            if (is_array($args)) {
                $p = \Voxgig\Struct\Struct::getprop($args, 'params');
                if (is_array($p)) {
                    $params = $p;
                }
            }
        }
        $out = [];
        foreach ($params as $pd) {
            $name = is_array($pd) ? ($pd['name'] ?? null) : null;
            if (!is_string($name) || $name === '') {
                continue;
            }
            $val = ($utility->param)($ctx, $pd);
            if ($val !== null) {
                $out[$name] = $val;
            }
        }
        return $out;
    }
}
