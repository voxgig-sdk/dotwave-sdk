# Dotwave SDK utility registration
require_relative '../core/utility_type'
require_relative 'clean'
require_relative 'done'
require_relative 'make_error'
require_relative 'feature_add'
require_relative 'feature_hook'
require_relative 'feature_init'
require_relative 'fetcher'
require_relative 'make_fetch_def'
require_relative 'make_context'
require_relative 'make_options'
require_relative 'make_request'
require_relative 'make_response'
require_relative 'make_result'
require_relative 'make_point'
require_relative 'make_spec'
require_relative 'make_url'
require_relative 'param'
require_relative 'prepare_auth'
require_relative 'prepare_body'
require_relative 'prepare_headers'
require_relative 'prepare_method'
require_relative 'prepare_params'
require_relative 'prepare_path'
require_relative 'prepare_query'
require_relative 'graphql'
require_relative 'result_basic'
require_relative 'result_body'
require_relative 'result_headers'
require_relative 'transform_request'
require_relative 'transform_response'
require_relative 'codec/index'

DotwaveUtility.registrar = ->(u) {
  u.clean = DotwaveUtilities::Clean
  u.clean_add = DotwaveUtilities::CleanAdd
  u.clean_secret = DotwaveUtilities::CleanSecret
  u.clean_explain = DotwaveUtilities::CleanExplain
  u.done = DotwaveUtilities::Done
  u.make_error = DotwaveUtilities::MakeError
  u.feature_add = DotwaveUtilities::FeatureAdd
  u.feature_hook = DotwaveUtilities::FeatureHook
  u.feature_init = DotwaveUtilities::FeatureInit
  u.fetcher = DotwaveUtilities::Fetcher
  u.make_fetch_def = DotwaveUtilities::MakeFetchDef
  u.make_context = DotwaveUtilities::MakeContext
  u.make_options = DotwaveUtilities::MakeOptions
  u.make_request = DotwaveUtilities::MakeRequest
  u.make_response = DotwaveUtilities::MakeResponse
  u.make_result = DotwaveUtilities::MakeResult
  u.make_point = DotwaveUtilities::MakePoint
  u.make_spec = DotwaveUtilities::MakeSpec
  u.make_url = DotwaveUtilities::MakeUrl
  u.param = DotwaveUtilities::Param
  u.prepare_auth = DotwaveUtilities::PrepareAuth
  u.prepare_body = DotwaveUtilities::PrepareBody
  u.prepare_headers = DotwaveUtilities::PrepareHeaders
  u.prepare_method = DotwaveUtilities::PrepareMethod
  u.prepare_params = DotwaveUtilities::PrepareParams
  u.prepare_path = DotwaveUtilities::PreparePath
  u.prepare_query = DotwaveUtilities::PrepareQuery
  u.graphql_body = DotwaveUtilities::GraphqlBody
  u.graphql_errors = DotwaveUtilities::GraphqlErrors
  u.result_basic = DotwaveUtilities::ResultBasic
  u.result_body = DotwaveUtilities::ResultBody
  u.result_headers = DotwaveUtilities::ResultHeaders
  u.transform_request = DotwaveUtilities::TransformRequest
  u.transform_response = DotwaveUtilities::TransformResponse
  # The body codecs this SDK was generated with; see codec/index.
  u.codec = DotwaveUtilities::CODEC
  u.multipart_boundary = DotwaveUtilities::CODEC["multipart_boundary"]
}
