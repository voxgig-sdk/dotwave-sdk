<?php
declare(strict_types=1);

// Dotwave SDK utility: result_headers

class DotwaveResultHeaders
{
    /**
     * @param DotwaveContext $ctx
     * @return ?DotwaveResult
     */
    public static function call(DotwaveContext $ctx): ?DotwaveResult
    {
        $response = $ctx->response;
        $result = $ctx->result;
        if ($result) {
            if ($response && is_array($response->headers)) {
                $result->headers = $response->headers;
            } else {
                $result->headers = [];
            }
        }
        return $result;
    }
}
