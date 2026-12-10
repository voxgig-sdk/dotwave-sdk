package utility

import (
	"github.com/voxgig-sdk/dotwave-sdk/go/core"
)

func prepareParamsUtil(ctx *core.Context) map[string]any {
	utility := ctx.Utility

	out := map[string]any{}
	for _, pd := range core.ParamDefs(ctx.Point) {
		val := utility.Param(ctx, pd)
		if val != nil && pd.Name != "" {
			out[pd.Name] = val
		}
	}

	return out
}
