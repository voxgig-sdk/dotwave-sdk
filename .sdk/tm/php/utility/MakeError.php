<?php
declare(strict_types=1);

// Dotwave SDK utility: make_error

require_once __DIR__ . '/../core/Operation.php';
require_once __DIR__ . '/../core/Result.php';
require_once __DIR__ . '/../core/Error.php';

class DotwaveMakeError
{
    /**
     * @param ?DotwaveContext $ctx
     * @param mixed $err
     * @return DotwaveError|mixed
     */
    public static function call(?DotwaveContext $ctx, mixed $err): mixed
    {
        if ($ctx === null) {
            require_once __DIR__ . '/../core/Context.php';
            $ctx = new DotwaveContext([], null);
        }
        $op = $ctx->op ?? new DotwaveOperation([]);
        $opname = $op->name;
        if ($opname === '' || $opname === '_') {
            $opname = 'unknown operation';
        }

        $result = $ctx->result ?? new DotwaveResult([]);
        $result->ok = false;

        if ($err === null) {
            $err = $result->err;
        }
        if ($err === null) {
            $err = $ctx->make_error('unknown', 'unknown error');
        }

        $errmsg = ($err instanceof DotwaveError) ? $err->msg
            : (($err instanceof \Throwable) ? $err->getMessage() : (string)$err);
        $msg = "DotwaveSDK: {$opname}: {$errmsg}";

        $result->err = null;
        $spec = $ctx->spec;

        $sdk_err = new DotwaveError(
            ($err instanceof DotwaveError) ? $err->sdk_code : '', $msg, $ctx);
        if ($err instanceof DotwaveError && null !== $err->timeout) {
            $sdk_err->timeout = $err->timeout;
        }
        // The token travels to the error the caller sees.
        if ($err instanceof DotwaveError && null !== $err->resume) {
            $sdk_err->resume = ($ctx->utility->clean)($ctx, $err->resume);
        }
        ($ctx->utility->clean)($ctx, $sdk_err);

        if ($ctx->ctrl->explain) {
            $ctx->ctrl->explain['err'] = ['message' => $sdk_err->msg];
            // A failure before done() leaves the record holding the live spec.
            ($ctx->utility->clean_explain)($ctx);
        }

        $sdk_err->result = ($ctx->utility->clean)($ctx, $result);
        $sdk_err->spec = ($ctx->utility->clean)($ctx, $spec);

        // Promote the HTTP status to the top level, so a consumer can branch
        // on `err->status` / `err->notFound()` rather than reaching into
        // `err->result`.
        $sdk_err->status = null === $result->status ? -1 : (int)$result->status;

        $ctx->ctrl->err = $sdk_err;

        // Fire PreUnexpected so features hooked on it close/record error paths
        // that never reach PreDone (e.g. a PrePoint short-circuit). Fires after
        // ctx.ctrl.err is set so hooks can read the error; features guard
        // against double-recording when PreDone already fired.
        if (isset($ctx->utility) && isset($ctx->utility->feature_hook)) {
            $ctx->unexpected_fired = true;
            ($ctx->utility->feature_hook)($ctx, "PreUnexpected");
        }

        if ($ctx->ctrl->throw_err === false) {
            return $result->resdata;
        }
        throw $sdk_err;
    }
}
