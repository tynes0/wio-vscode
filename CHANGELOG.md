# Changelog

## 0.20.31

- Align product metadata with Wio's direct local source-package release.
- Existing project/file commands use the compiler-owned package context; the
  extension does not introduce a competing import resolver.
- No new language-service, debugger or manifest-completion feature is claimed.

## 0.20.30

- Align package and compatibility metadata with Wio 0.20.30 closure fixes.
- No new editor behavior, language service or debugger feature is claimed.
- Compiler/runtime fixes and platform qualification belong to the core release;
  this companion package keeps the supported product versions aligned.

## 0.20.27

- Align package metadata with Wio's build cancellation, publication and Windows path safety fixes.
- No editor behavior, language-server or debugger feature changes.
- Package checks and 33 unit tests passed; 9 opt-in integration cases remain separate.

## 0.20.26

- Align package metadata with Wio's independent IR/backend stages and explicit native compiler driver.
- No editor behavior, language-server or debugger feature changes.
- Package checks and 33 unit tests passed; 9 opt-in integration cases remain separate.

## 0.20.25

- Align with Wio's reusable syntax/semantic frontend and shared CLI analysis API.
- This is package alignment, not a new language server or debugger implementation.
- Package checks and 33 unit tests passed; 9 opt-in integration cases remain separate.

## 0.20.24

- Align with the combined Wio callable/Task and native module lifecycle release.
- Core 0.20.23 was withheld; its compiler fixes are included in 0.20.24.
- No editor behavior changes. Package checks and 33 unit tests passed; 9 opt-in integration tests were not run in this metadata-only pass.

## 0.20.23

- Align package metadata with Wio's bound-method callable and VM Task member parity fixes.
- No editor syntax, analysis routing or command invocation behavior changes.
- Qualification: package checks and 33 unit tests; the 9 opt-in integration cases are separate from this metadata-only gate.

## 0.20.22

- Align package metadata with Wio's VM behavioral attribute pipeline and async cleanup fixes.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.21

- Align package metadata with Wio's array pattern projection, generic binding and cleanup fixes.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.20

- Align package metadata with Wio's VM Task.Block and recoverable cancellation fixes.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.19

- Align package metadata with Wio's known local-borrow callable escape diagnostics.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.18

- Align package metadata with Wio's empty/singleton Tuple and generic pack dispatch fixes.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.17

- Align package metadata with Wio's classified GNU library-search warm-build patch.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.16

- Align package metadata with Wio's nullable-flow and object field-place fixes.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.15

- Align package metadata with Wio's concrete tuple/VM lifetime and release-tool patch.
- No editor syntax, analysis routing or command invocation behavior changes.

## 0.20.14

- Align package metadata with Wio's array Get Some/None VM fix.
- No editor behavior, syntax or CLI command changes.

## 0.20.13

- Align the extension package with Wio's Owned resource/default-callable VM initialization fix.
- No editor behavior, syntax or CLI command changes.

## 0.20.12

- Align the extension package with Wio's native/VM finite numeric fit parity fix.
- No editor behavior, syntax or CLI command changes.

## 0.20.11

- Align package metadata with Wio's maintainer impact-based test selection and evidence pass.
- No editor behavior or CLI command changes.

## 0.20.10

- Align package metadata with Wio's bounded native warm-build preparation pass.
- No editor behavior changes; installed compiler commands retain their existing interface.

## 0.20.9

- Align package metadata with Wio's custom-native VM shared/static adapter cache and private-cohort build path.
- No editor behavior changes; manifest-aware commands use the installed compiler and runtime package.

## 0.20.8

- Align package metadata with Wio's application delta, component-copy and f32 parity fixes.
- No editor behavior changes; rebuild VM applications with the updated compiler.

## 0.20.7

- Align package metadata with Wio's standard-covered VM shared/static build path.
- No editor behavior changes; manifest-aware commands continue through the CLI.

## 0.20.6

- Align package metadata with Wio native VM warm-build/source-cache improvements.
- No editor behavior changes; existing manifest-aware commands use the updated CLI.

## 0.20.5

- Align package metadata with Wio's native VM adapter cache and private build cohorts.
- No editor behavior changes; project commands continue through the manifest-aware CLI.

## 0.20.4

- Align package metadata with Wio native dependency records; compatibility remains 0.20.x.
- No editor behavior changes. Adapter cache reuse remains a separate compiler patch.

## 0.20.3

- Align package metadata with Wio native adapter requirements reports; compatibility remains 0.20.x.
- No editor behavior changes or adapter cache reuse in this release.

## 0.20.2

- Align package metadata with Wio's bytecode-first VM executable builds; compatibility remains 0.20.x.
- No editor runtime or diagnostics changes. Native project builds still use the manifest-aware CLI.

## 0.20.1

- Align package metadata with the Wio VM execution-policy patch; compatibility remains 0.20.x.
- No diagnostics, build/run command or editor-runtime behavior changes in this package.

## 0.20.0

- Route project diagnostics and save checks through analysis-only `wio project check`, not a native project build.
- Preserve manifest imports/includes and library targets; clarify that native C++ and backend errors require explicit builds.
- Requires the matching 0.20.x CLI with `project check`; no build fallback on older toolchains.

## 0.19.0

- Align package and compatibility metadata with the Wio 0.19 interim release.
- Retain manifest-aware project builds/checks and library-file diagnostics.
- This is a compatibility update, not a VM debugger or a language-server rewrite.

## 0.18.1

- Aligned extension package metadata with the Wio 0.18.1 Typed WIR hotfix release.

## 0.18.0

- Aligned extension and compatibility metadata with Wio 0.18.
- Qualified the existing language, diagnostics, project commands, and
  application tooling against the Lowered-WIR C++ release backend.

## 0.17.0

- Aligned extension and compatibility metadata with Wio 0.17.
- Replaced legacy application/system snippets with ordinary lifecycle
  functions and attribute-driven scheduling.
- Added completion documentation for `Start`, `Update`, `Close`, `Fixed`,
  `After`, `Main`, and the reserved `Worker` scheduling contract.

## 0.16.0

- Aligned extension and compatibility metadata with Wio 0.16.
- Added resource/schedule/fixed-stage language vocabulary and hover guidance.
- Added current snippets for monotonic update deltas, deterministic scheduled
  resource injection, and cancellation-aware async file I/O.

## 0.15.0

- Adopted canonical bracket attributes while retaining legacy migration
  highlighting.
- Added typed attribute constraints, Unicode, const-generic, inferred-array,
  and guarded-match editor surfaces.

## 0.14.0

- Aligned extension/package metadata with the Wio 0.14 release line.
- Added completion/hover descriptions for exact JSON numbers, typed
  serialization codecs, Unicode normalization forms, and bounded regex match
  records.
- Kept the 0.13 language grammar intact while advancing the standard-library
  and SDK value-parity vocabulary.

## 0.13.0

- Added Wio 0.13 Unicode `text` and `u"..."`/`u$"..."` grammar support.
- Added completion and snippets for compact/named typed attributes, textual
  const generics, fixed-array extent inference, and guarded match arms.
- Made the extension status/output version derive from package metadata and
  aligned all extension metadata with Wio 0.13.0.

## 0.12.0

- Added Wio 0.12 structured-concurrency highlighting, completion, hover, and
  an `async scope`/`spawn` snippet.
- Advanced extension/package metadata alongside the Wio 0.12 toolchain.

## 0.11.1

- Routed files owned by a makewio/JSON manifest through full project
  build/run/describe operations instead of losing native and source settings in
  single-file mode.
- Added explicit source-root membership so scratch files nested beside a
  project remain standalone.
- Standalone files without `Entry` now check as library targets; run is blocked
  with an actionable explanation rather than a fake entry-point diagnostic.
- Corrected C++ emission to avoid the invalid `file check --emit-cpp` pairing.
- Added project-scoped diagnostic replacement, run-time compile diagnostics,
  multi-root settings, and automatic project checks after native C/C++ saves.
- Added real compiler fixtures for multi-file Wio, native-header/native-source
  Wio+C++, standalone libraries, and standalone executables.

## 0.11.0

- Rebuilt the extension around separate CLI, diagnostics, project, index, and
  language-provider modules.
- Added Wio 0.11 application/system lifecycle, async/coroutine, typed attribute,
  modern native bridge, Option/Result, and standard-library language support.
- Added incremental workspace symbols, completion, hover, definition,
  references, signature help, and document outlines.
- Added project build/run/test, environment doctor, backend information, C++
  emission, index restart, and output commands.
- Added current snippets, deterministic tests, package validation, and explicit
  compiler-extension version synchronization.
