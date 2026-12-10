<?php
declare(strict_types=1);

// Dotwave SDK utility: the body codecs this model's points use; generated per model.
require_once __DIR__ . '/RawCodec.php';

class DotwaveCodec
{
    public static function all(): array
    {
        return [
            'raw' => [DotwaveRawCodec::class, 'read'],
        ];
    }
}
