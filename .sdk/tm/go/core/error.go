package core

import "encoding/json"

type DotwaveError struct {
	IsDotwaveError bool
	Sdk                string
	Code               string
	Msg                string
	// Reachable for a debugger, invisible to a serialiser: the context holds
	// the live spec and options, and an error is what gets logged.
	Ctx    *Context `json:"-"`
	Result any
	Spec   any
	// The HTTP status, -1 when there was no response.
	Status int
	// A file transfer's limit that expired: `{ kind, ms }`.
	Timeout map[string]any `json:"-"`
	// What failed before this error stood in for it, such as the error the
	// caller's own fetcher returned, raw; never serialised.
	Cause  error          `json:"-"`
	Resume map[string]any `json:",omitempty"`
}

func NewDotwaveError(code string, msg string, ctx *Context) *DotwaveError {
	return &DotwaveError{
		IsDotwaveError: true,
		Sdk:                "Dotwave",
		Code:               code,
		Msg:                msg,
		Ctx:                ctx,
		Status:             -1,
	}
}

func (e *DotwaveError) NotFound() bool {
	return 404 == e.Status
}

func (e *DotwaveError) Error() string {
	return e.Msg
}

func (e *DotwaveError) Unwrap() error {
	return e.Cause
}

// What makeError attached is already cleaned; the context is not part of
// the record.
func (e *DotwaveError) Record() map[string]any {
	return map[string]any{
		"sdk":     e.Sdk,
		"code":    e.Code,
		"message": e.Msg,
		"status":  e.Status,
		"result":  e.Result,
		"spec":    e.Spec,
	}
}

func (e *DotwaveError) MarshalJSON() ([]byte, error) {
	return json.Marshal(e.Record())
}
