<?php
declare(strict_types=1);

// Dotwave SDK context

require_once __DIR__ . '/Control.php';
require_once __DIR__ . '/Operation.php';
require_once __DIR__ . '/Spec.php';
require_once __DIR__ . '/Result.php';
require_once __DIR__ . '/Response.php';
require_once __DIR__ . '/Error.php';
require_once __DIR__ . '/Helpers.php';

class DotwaveContext implements \JsonSerializable
{
    public string $id;
    public array $out;
    public mixed $client;
    public ?DotwaveUtility $utility;
    public DotwaveControl $ctrl;
    public array $meta;
    public ?array $config;
    public ?array $entopts;
    public ?array $options;
    // The clean registry, beside the options rather than in them.
    public ?\stdClass $cleancfg = null;
    public mixed $entity;
    public ?array $shared;
    public array $opmap;
    public array $data;
    public array $reqdata;
    public array $match;
    public array $reqmatch;
    public ?array $point;
    public ?DotwaveSpec $spec;
    public ?DotwaveResult $result;
    public ?DotwaveResponse $response;
    public DotwaveOperation $op;
    // Set by make_error as it fires PreUnexpected, which fires once per
    // operation.
    public bool $unexpected_fired = false;
    // The values of the point's binary fields, lifted out of reqdata.
    public ?array $sources = null;
    // A binary handle's transfer: the control's own record, counted in place.
    public mixed $transfer = null;

    public function __construct(array $ctxmap = [], ?self $basectx = null)
    {
        $this->id = 'C' . random_int(10000000, 99999999);
        $this->out = [];

        $this->client = DotwaveHelpers::get_ctx_prop($ctxmap, 'client') ?? ($basectx ? $basectx->client : null);
        $this->utility = DotwaveHelpers::get_ctx_prop($ctxmap, 'utility') ?? ($basectx ? $basectx->utility : null);

        $this->ctrl = new DotwaveControl();
        $ctrl_raw = DotwaveHelpers::get_ctx_prop($ctxmap, 'ctrl');
        if (is_array($ctrl_raw)) {
            if (array_key_exists('throw', $ctrl_raw)) {
                $this->ctrl->throw_err = $ctrl_raw['throw'];
            }
            if (isset($ctrl_raw['explain']) && is_array($ctrl_raw['explain'])) {
                $this->ctrl->explain = $ctrl_raw['explain'];
            }
            if (array_key_exists('actor', $ctrl_raw)) {
                $this->ctrl->actor = $ctrl_raw['actor'];
            }
            if (isset($ctrl_raw['accept']) && is_string($ctrl_raw['accept'])) {
                $this->ctrl->accept = $ctrl_raw['accept'];
            }
            if (isset($ctrl_raw['paging']) && is_array($ctrl_raw['paging'])) {
                $this->ctrl->paging = $ctrl_raw['paging'];
            }
            if (isset($ctrl_raw['transfer']) &&
                (is_array($ctrl_raw['transfer']) || $ctrl_raw['transfer'] instanceof \ArrayAccess)) {
                $this->ctrl->transfer = $ctrl_raw['transfer'];
            }
            if (isset($ctrl_raw['progress']) && is_callable($ctrl_raw['progress'])) {
                $this->ctrl->progress = $ctrl_raw['progress'];
            }
            if (isset($ctrl_raw['signal'])) {
                $this->ctrl->signal = $ctrl_raw['signal'];
            }
        } elseif ($basectx !== null && $basectx->ctrl !== null
            && DotwaveHelpers::get_ctx_prop($ctxmap, "opname") === null) {
            $this->ctrl = $basectx->ctrl;
        }

        $m = DotwaveHelpers::get_ctx_prop($ctxmap, 'meta');
        $this->meta = is_array($m) ? $m : ($basectx ? $basectx->meta ?? [] : []);

        $cfg = DotwaveHelpers::get_ctx_prop($ctxmap, 'config');
        $this->config = is_array($cfg) ? $cfg : ($basectx ? $basectx->config : null);

        $eo = DotwaveHelpers::get_ctx_prop($ctxmap, 'entopts');
        $this->entopts = is_array($eo) ? $eo : ($basectx ? $basectx->entopts : null);

        $o = DotwaveHelpers::get_ctx_prop($ctxmap, 'options');
        $this->options = is_array($o) ? $o : ($basectx ? $basectx->options : null);
        $cc = DotwaveHelpers::get_ctx_prop($ctxmap, 'cleancfg');
        $this->cleancfg = $cc instanceof \stdClass ? $cc : ($basectx ? $basectx->cleancfg : null);

        $e = DotwaveHelpers::get_ctx_prop($ctxmap, 'entity');
        $this->entity = $e ?? ($basectx ? $basectx->entity : null);

        $s = DotwaveHelpers::get_ctx_prop($ctxmap, 'shared');
        $this->shared = is_array($s) ? $s : ($basectx ? $basectx->shared : null);

        $om = DotwaveHelpers::get_ctx_prop($ctxmap, 'opmap');
        $this->opmap = is_array($om) ? $om : ($basectx ? $basectx->opmap ?? [] : []);

        $this->data = DotwaveHelpers::to_map(DotwaveHelpers::get_ctx_prop($ctxmap, 'data')) ?? [];
        $this->reqdata = DotwaveHelpers::to_map(DotwaveHelpers::get_ctx_prop($ctxmap, 'reqdata')) ?? [];
        $this->match = DotwaveHelpers::to_map(DotwaveHelpers::get_ctx_prop($ctxmap, 'match')) ?? [];
        $this->reqmatch = DotwaveHelpers::to_map(DotwaveHelpers::get_ctx_prop($ctxmap, 'reqmatch')) ?? [];

        $pt = DotwaveHelpers::get_ctx_prop($ctxmap, 'point');
        $this->point = is_array($pt) ? $pt : ($basectx ? $basectx->point : null);

        $sp = DotwaveHelpers::get_ctx_prop($ctxmap, 'spec');
        $this->spec = ($sp instanceof DotwaveSpec) ? $sp : ($basectx ? $basectx->spec : null);

        $r = DotwaveHelpers::get_ctx_prop($ctxmap, 'result');
        $this->result = ($r instanceof DotwaveResult) ? $r : ($basectx ? $basectx->result : null);

        $rp = DotwaveHelpers::get_ctx_prop($ctxmap, 'response');
        $this->response = ($rp instanceof DotwaveResponse) ? $rp : ($basectx ? $basectx->response : null);

        $this->transfer = $this->ctrl->transfer;

        $opname = DotwaveHelpers::get_ctx_prop($ctxmap, 'opname') ?? '';
        $this->op = $this->resolve_op($opname);
    }

    public function resolve_op(string $opname): DotwaveOperation
    {
        // Cache key is `<entity>:<opname>` so two entities with the same op
        // (e.g. both have a "list") get distinct cached Operations. Keying
        // on opname alone caused the first-resolved entity's points to be
        // served to every subsequent entity's call.
        $entname = (is_object($this->entity) && method_exists($this->entity, 'get_name'))
            ? $this->entity->get_name()
            : '_';
        $cacheKey = $entname . ':' . $opname;

        if (isset($this->opmap[$cacheKey])) {
            return $this->opmap[$cacheKey];
        }
        if ($opname === '') {
            return new DotwaveOperation([]);
        }

        $opcfg = \Voxgig\Struct\Struct::getpath($this->config, "entity.{$entname}.op.{$opname}");

        $input = ($opname === 'update' || $opname === 'create' || $opname === 'patch') ? 'data' : 'match';

        $points = [];
        if (is_array($opcfg)) {
            $t = \Voxgig\Struct\Struct::getprop($opcfg, 'points');
            if (is_array($t)) {
                $points = $t;
            }
        }

        $op = new DotwaveOperation([
            'entity' => $entname,
            'name' => $opname,
            'input' => $input,
            'points' => $points,
        ]);
        $this->opmap[$cacheKey] = $op;
        return $op;
    }

    public function make_error(string $code, string $msg): DotwaveError
    {
        return new DotwaveError($code, $msg, $this);
    }

    // The serialised context leaves the pipeline (a logger, a dump), so it
    // is cleaned; the live fields stay raw for the pipeline's own use.
    public function jsonSerialize(): mixed
    {
        $record = [
            'id' => $this->id,
            'op' => $this->op,
            'spec' => $this->spec,
            'entity' => $this->entity,
            'result' => $this->result,
            'response' => $this->response,
            'meta' => $this->meta,
        ];
        $clean = null === $this->utility ? null : $this->utility->clean;
        return is_callable($clean) ? $clean($this, $record) : $record;
    }

    public function __debugInfo(): array
    {
        $record = $this->jsonSerialize();
        return is_array($record) ? $record : ['record' => $record];
    }
}
