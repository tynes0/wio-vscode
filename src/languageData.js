"use strict";

const KEYWORDS = [
  "after", "and", "application", "as", "assumed", "async", "attribute", "await",
  "before", "break", "component", "conflicts", "const", "continue", "coroutine",
  "during", "else", "enum", "every", "extension", "false", "fit", "fixed", "flag",
  "flagset", "fn", "for", "foreach", "if", "in", "interface", "is", "let",
  "loop", "match", "mut", "native", "none", "not", "object", "on", "opaque",
  "or", "private", "protected", "public", "realm", "ref", "repeatable", "resource",
  "retain", "return", "run", "schedule", "scoped", "self", "spawn", "stage", "system", "thread", "true", "type",
  "using", "view", "when", "where", "while", "with", "yield"
];

const TYPES = [
  "bool", "byte", "char", "f32", "f64", "i8", "i16", "i32", "i64",
  "isize", "object", "string", "text", "u8", "u16", "u32", "u64", "uchar", "usize", "void"
];

const BUILTINS = {
  "Std::Option<T>": "Optional value. Match with Some(value) and None.",
  "Std::Result<T>": "Fallible result. Ok carries T; Err carries a structured ResultError. Ordinary calls preserve Result, ! unwraps or panics, and ? propagates without flattening nested Results.",
  "Std::ResultError": "Structured domain/code/nativeCode/message error. Is(code) checks the standard domain; WithContext returns a copy preserving machine identity.",
  "Std::ResultCode": "Portable failure codes 1-17 in ResultDomain::standard (6); existing domain-specific codes retain their meanings.",
  "Std::ResultDomain": "Machine error domain. Compare domain and code together, never translated message text.",
  "Std::ResultUnit": "Unit payload used by operations without a value.",
  "Std::UnitResult": "Exact alias for Std::Result<Std::ResultUnit>. Construct with OkUnit/ErrUnit; ordinary, ! and ? call semantics are unchanged.",
  "T[]": "Growable contiguous array.",
  "Std::Vector2": "Two-component numeric value.",
  "Std::Vector3": "Three-component numeric value.",
  "Std::Vector4": "Four-component numeric value.",
  "Std::Span": "Non-generic range descriptor used with borrowed arrays.",
  "Std::Queue<T>": "FIFO collection.",
  "Std::Set<T>": "Ordered unique-value collection.",
  "Std::UnorderedSet<T>": "Hash-backed unique-value collection.",
  "Std::Tuple": "Fixed-size heterogeneous values.",
  "Std::JsonValue": "JSON value with exact numeric tokens, checked integer accessors, parse, inspection, and writing support.",
  "Std::Codec<TValue, TWire>": "Typed checked encoder/decoder pair for composing serialization boundaries.",
  "Std::Unicode::NormalizationForm": "Unicode 17 NFC, NFD, NFKC, or NFKD normalization form.",
  "Std::RegexMatch": "Bounded regex match record with byte offsets and captures.",
  "Std::Task<T>": "Asynchronous result that can be polled or awaited.",
  "Std::CancellationSource": "Cooperative cancellation source and token owner.",
  "Std::Async::CancellationToken": "Copyable cooperative cancellation signal accepted by async I/O.",
  "Std::Time::Instant": "Monotonic time point for duration measurement."
};

const ATTRIBUTES = {
  "CppHeader": "Includes a C++ header for a declaration.",
  "CppName": "Maps a Wio declaration to its native C++ name.",
  "cpp::opaque": "Marks a native value as opaque to Wio.",
  "Native": "Declares a native-backed type or callable.",
  "Export": "Exports a narrow C ABI entry point for native hosts.",
  "default": "Applies default visibility or declaration policy.",
  "generate_ctors": "Requests generated component constructors.",
  "attribute::Targets": "Narrows the valid declaration targets.",
  "attribute::Processor": "Attaches one checked processor phase.",
  "attribute::Requires": "Requires effective companion attributes.",
  "attribute::RequiresAny": "Requires at least one companion attribute.",
  "attribute::Conflicts": "Rejects incompatible effective attributes.",
  "attribute::OnlyWith": "Restricts the effective companion set.",
  "attribute::Before": "Orders a processor before named attributes.",
  "attribute::After": "Orders an attribute processor or application stage after a named dependency.",
  "Start": "Binds a descriptive application or system function to the start lifecycle.",
  "Update": "Binds a descriptive application or system function to the per-frame update lifecycle.",
  "Close": "Binds a descriptive application or system function to the close lifecycle.",
  "Fixed": "Runs an application stage at a positive fixed frequency.",
  "After": "Orders an application stage after a named function or system field.",
  "Main": "Requires an application stage to run on the main thread.",
  "Worker": "Reserved for conflict-checked worker scheduling; rejected in Wio 0.18."
};

const DOCS = {
  application: "Defines one stack-resident process root. Wio 0.18 uses ordinary fields/functions plus lifecycle and schedule attributes.",
  system: "Defines stack-resident application behavior using ordinary fields and Start/Update/Close functions.",
  resource: "Legacy v0.16 spelling for application-owned state used by explicit resource-injection schedules.",
  schedule: "Legacy v0.16 explicit schedule; new stages use [Fixed], [After], and [Main] on application functions.",
  async: "Marks a function or method as asynchronous.",
  await: "Suspends the current async flow until the awaited operation completes.",
  coroutine: "Defines or names a resumable computation.",
  spawn: "Starts a child task owned by the nearest lexical async scope.",
  attribute: "Declares a typed user attribute applied with `[Attribute]` or activated with `using`; local handler attributes may compose lifecycle and scheduling contracts.",
  extension: "Adds externally implemented member-style behavior to a component or type.",
  with: "Legacy postfix attribute migration input; prefer `[Attribute]`.",
  using: "Applies a compilation-unit or import-oriented attribute.",
  match: "Pattern-matches enums, Option, Result, and other supported values.",
  ref: "A mutable borrowed reference.",
  view: "A read-only borrowed view."
};

module.exports = { KEYWORDS, TYPES, BUILTINS, ATTRIBUTES, DOCS };
