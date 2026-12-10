<?php
declare(strict_types=1);

// Dotwave SDK utility: prepare_path

class DotwavePreparePath
{
    /**
     * @param DotwaveContext $ctx
     * @return string
     */
    public static function call(DotwaveContext $ctx): string
    {
        $point = $ctx->point;
        $parts = [];
        if ($point) {
            $p = \Voxgig\Struct\Struct::getprop($point, 'parts');
            if (is_array($p)) {
                $parts = $p;
            }
        }
        return \Voxgig\Struct\Struct::join($parts, '/', true);
    }
}
