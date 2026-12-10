<?php
declare(strict_types=1);

// Dotwave SDK utility: make_context

require_once __DIR__ . '/../core/Context.php';

class DotwaveMakeContext
{
    /**
     * @param array<string, mixed> $ctxmap
     * @param ?DotwaveContext $basectx
     * @return DotwaveContext
     */
    public static function call(array $ctxmap, ?DotwaveContext $basectx): DotwaveContext
    {
        return new DotwaveContext($ctxmap, $basectx);
    }
}
