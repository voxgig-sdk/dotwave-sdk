// Package codec holds the body codecs this model's points use; this index
// is generated per model.
package codec

import "github.com/voxgig-sdk/dotwave-sdk/go/core"

var CODEC = core.Codec{
	Raw:       ReadRaw,
}

var MultipartBoundary func(ctx *core.Context) string
