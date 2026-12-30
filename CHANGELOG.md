## [1.8.4](https://github.com/kk-spartans/electron/compare/v1.8.3...v1.8.4) (2026-12-30)


### Bug Fixes

* bond disconnected metal centers to ligands in any spawned coordination complex ([88255a7](https://github.com/kk-spartans/electron/commit/88255a74c4b99f761f99f4af7471843421268761))
* connect fragmented coordination complexes so cisplatin renders bonded to Pt ([5c2c97a](https://github.com/kk-spartans/electron/commit/5c2c97aa25aba7d6a3eb60ef7ac4411106395a5a))
* **nix:** update bun deps hash after lockfile change ([378e6ed](https://github.com/kk-spartans/electron/commit/378e6edb785c85341268e5923485f5268f95265a))

## [1.8.3](https://github.com/kk-spartans/electron/compare/v1.8.2...v1.8.3) (2026-10-14)


### Bug Fixes

* **ci:** delete Cloudflare Pages preview on PR close ([5f6fa9a](https://github.com/kk-spartans/electron/commit/5f6fa9a4e76bd3efd32a91d8c81a2bc5baa5d6b1))

## [1.8.2](https://github.com/kk-spartans/electron/compare/v1.8.1...v1.8.2) (2026-10-14)


### Bug Fixes

* restore searxng in arion-compose, drop dead limiter.toml mount ([63ce9d6](https://github.com/kk-spartans/electron/commit/63ce9d65cb60696454d8d5ba8e9732e6df4127e8))

## [1.8.1](https://github.com/kk-spartans/electron/compare/v1.8.0...v1.8.1) (2026-10-14)


### Bug Fixes

* oxfmt formatting and react-doctor nested interactive element ([4ec7b5c](https://github.com/kk-spartans/electron/commit/4ec7b5c00aabeec9254876a0000641c4639e0a5d))
* remove nested interactive rotate handle, clean up CSS ([b33ef3f](https://github.com/kk-spartans/electron/commit/b33ef3f6a49c8e6f1d18f06c41b668b946f58800))

# [1.8.0](https://github.com/kk-spartans/electron/compare/v1.7.0...v1.8.0) (2026-10-14)


### Features

* accept bare SMILES in the molecule input ([#2](https://github.com/kk-spartans/electron/issues/2)) ([25ad7cc](https://github.com/kk-spartans/electron/commit/25ad7ccb3b707c136a9918c84f6798b932720e63))

# [1.7.0](https://github.com/kk-spartans/electron/compare/v1.6.18...v1.7.0) (2026-10-14)


### Features

* auto-angle toggle and pinnable ionic charges ([#5](https://github.com/kk-spartans/electron/issues/5)) ([c37ace0](https://github.com/kk-spartans/electron/commit/c37ace03cd90661b69456278761095999b530f64))

## [1.6.18](https://github.com/kk-spartans/electron/compare/v1.6.17...v1.6.18) (2026-09-22)


### Bug Fixes

* pan canvas on two-finger trackpad drag, zoom only on pinch ([#4](https://github.com/kk-spartans/electron/issues/4)) ([0962b25](https://github.com/kk-spartans/electron/commit/0962b254631b8c02f4a31279a77cdb6cc3089f23))

## [1.6.17](https://github.com/kk-spartans/electron/compare/v1.6.16...v1.6.17) (2026-09-21)


### Bug Fixes

* update existing preview comment instead of posting duplicates ([46b23f2](https://github.com/kk-spartans/electron/commit/46b23f23933d71012466179d98db58029f3078f3))

## [1.6.16](https://github.com/kk-spartans/electron/compare/v1.6.15...v1.6.16) (2026-09-21)


### Bug Fixes

* deploy previews to electron-app project and comment pages plus docker tag on PR ([f13efac](https://github.com/kk-spartans/electron/commit/f13efac46e1a6d0807c15ee8025f2b8b5411487d))

## [1.6.15](https://github.com/kk-spartans/electron/compare/v1.6.14...v1.6.15) (2026-09-21)


### Bug Fixes

* specify production branch when creating cloudflare preview project ([f558378](https://github.com/kk-spartans/electron/commit/f558378199f5caf3c71c8f0d84c1f00824d15bf1))

## [1.6.14](https://github.com/kk-spartans/electron/compare/v1.6.13...v1.6.14) (2026-09-21)


### Bug Fixes

* tag full ghcr image name in preview docker push ([abaff31](https://github.com/kk-spartans/electron/commit/abaff3125209e37d483f4cb4936853652798cbec))

## [1.6.13](https://github.com/kk-spartans/electron/compare/v1.6.12...v1.6.13) (2026-09-20)


### Bug Fixes

* use nix store cache for preview reactions ([#9](https://github.com/kk-spartans/electron/issues/9)) ([88c89bc](https://github.com/kk-spartans/electron/commit/88c89bcba3d8092aaba187780a1e4837e7794f3c))

## [1.6.12](https://github.com/kk-spartans/electron/compare/v1.6.11...v1.6.12) (2026-09-20)


### Bug Fixes

* update electron-reactions output hash ([b9e8990](https://github.com/kk-spartans/electron/commit/b9e89909023a82783ab8a697eb98fdafb72d5e9e))

## [1.6.11](https://github.com/kk-spartans/electron/compare/v1.6.10...v1.6.11) (2026-09-17)


### Bug Fixes

* encode PubChem path segments and clarify 404 errors ([#1](https://github.com/kk-spartans/electron/issues/1)) ([ec563df](https://github.com/kk-spartans/electron/commit/ec563df42fbdc5f9f9413a330525c7838dca1130))

## [1.6.10](https://github.com/kk-spartans/electron/compare/v1.6.9...v1.6.10) (2026-08-23)


### Bug Fixes

* retry transient model provider failures ([b50b524](https://github.com/kk-spartans/electron/commit/b50b524391e2bcfc79f1c33f0cf4dea85ae1b818))

## [1.6.9](https://github.com/kk-spartans/electron/compare/v1.6.8...v1.6.9) (2026-08-23)


### Bug Fixes

* drop unusable searxng engines and silence limiter warning ([fd981e9](https://github.com/kk-spartans/electron/commit/fd981e9ffcdbda6274db12412c385777b39cfc26))

## [1.6.8](https://github.com/kk-spartans/electron/compare/v1.6.7...v1.6.8) (2026-08-23)


### Bug Fixes

* match reaction clones by formula and harden lookups ([47739d3](https://github.com/kk-spartans/electron/commit/47739d3eec9521f69939bd6487b8e323933c82d6))

## [1.6.7](https://github.com/kk-spartans/electron/compare/v1.6.6...v1.6.7) (2026-08-23)


### Bug Fixes

* allow keyless reaction API and surface provider errors ([580dd91](https://github.com/kk-spartans/electron/commit/580dd916b57124e339bad2892c310c8be2d24ab3))

## [1.6.6](https://github.com/kk-spartans/electron/compare/v1.6.5...v1.6.6) (2026-08-04)


### Bug Fixes

* normalize model structure selection keys ([aa16cf6](https://github.com/kk-spartans/electron/commit/aa16cf682704c8144eadeacb2f86adba63e1cdea))

## [1.6.5](https://github.com/kk-spartans/electron/compare/v1.6.4...v1.6.5) (2026-08-04)


### Bug Fixes

* accept normalized CID selection JSON ([ebee40f](https://github.com/kk-spartans/electron/commit/ebee40fd37363becf30300f76928bcab89bbab85))

## [1.6.4](https://github.com/kk-spartans/electron/compare/v1.6.3...v1.6.4) (2026-08-04)


### Bug Fixes

* resolve ambiguous AI products with model ([3c70f24](https://github.com/kk-spartans/electron/commit/3c70f24046b3013183a54763321786e76c9f000a))

## [1.6.3](https://github.com/kk-spartans/electron/compare/v1.6.2...v1.6.3) (2026-08-04)


### Bug Fixes

* resolve AI reaction formula products ([2f14681](https://github.com/kk-spartans/electron/commit/2f14681dddb237aff1848779cf6de56f97d49b91))

## [1.6.2](https://github.com/kk-spartans/electron/compare/v1.6.1...v1.6.2) (2026-08-04)


### Bug Fixes

* export the actual Bun dependency closure ([9f119bb](https://github.com/kk-spartans/electron/commit/9f119bb6d02cd7582f0116fe704fe5eb9be4305b))
* preserve reaction build cache across releases ([941411d](https://github.com/kk-spartans/electron/commit/941411d5df6dd685f1d564cd00733466f94ce740))

## [1.6.1](https://github.com/kk-spartans/electron/compare/v1.6.0...v1.6.1) (2026-08-04)


### Bug Fixes

* preserve compiled server payload ([d4057e4](https://github.com/kk-spartans/electron/commit/d4057e4bbe3657c3ae91396b300e4f4d9b95f6f9))

# [1.6.0](https://github.com/kk-spartans/electron/compare/v1.5.0...v1.6.0) (2026-08-04)


### Features

* add structured output probing and web search ([a9329c4](https://github.com/kk-spartans/electron/commit/a9329c46b03f71461561c62fb167faee0055c423))

# [1.5.0](https://github.com/kk-spartans/electron/compare/v1.4.0...v1.5.0) (2026-08-03)


### Features

* **api:** structured output with json_schema, disable reasoning for speed ([36b704e](https://github.com/kk-spartans/electron/commit/36b704ecbf9d763d7a56d3db8bb6b0c1c7fb0af9))

# [1.4.0](https://github.com/kk-spartans/electron/compare/v1.3.3...v1.4.0) (2026-08-02)


### Features

* migrate docker build to nix with store caching ([409d6b7](https://github.com/kk-spartans/electron/commit/409d6b7a9ffe35d674972ccd9aa8d2d14839accb))

# [1.4.0](https://github.com/kk-spartans/electron/compare/v1.3.3...v1.4.0) (2026-08-02)


### Features

* migrate docker build to nix with store caching ([409d6b7](https://github.com/kk-spartans/electron/commit/409d6b7a9ffe35d674972ccd9aa8d2d14839accb))

## [1.3.3](https://github.com/kk-spartans/electron/compare/v1.3.2...v1.3.3) (2026-07-31)

### Bug Fixes

- key reaction choices by product route ([7177715](https://github.com/kk-spartans/electron/commit/7177715921a6d4712e2ca86ea3baefc8c3a20d9c))

## [1.3.2](https://github.com/kk-spartans/electron/compare/v1.3.1...v1.3.2) (2026-07-30)

### Bug Fixes

- avoid duplicate reaction index preparation ([f59be85](https://github.com/kk-spartans/electron/commit/f59be85b9b45463be28ec5d87b85b953b737dcb1))

## [1.3.1](https://github.com/kk-spartans/electron/compare/v1.3.0...v1.3.1) (2026-07-30)

### Bug Fixes

- load rdkit in reaction workers ([b95d980](https://github.com/kk-spartans/electron/commit/b95d980dcb6243cf28a64e406d7dc05a103d7d1c))

# [1.3.0](https://github.com/kk-spartans/electron/compare/v1.2.0...v1.3.0) (2026-07-30)

### Features

- add multi-source reaction index ([4c11d45](https://github.com/kk-spartans/electron/commit/4c11d4522f5924bab59e27cac2ceace20e4235d6))
- improve chemistry canvas interactions ([60ab9c3](https://github.com/kk-spartans/electron/commit/60ab9c3a77a70f8ef6f715282cf488c4a3bcc9a6))

# [1.2.0](https://github.com/kk-spartans/electron/compare/v1.1.5...v1.2.0) (2026-07-30)

### Features

- persist canvas autosaves in OPFS ([3671c5b](https://github.com/kk-spartans/electron/commit/3671c5b6acd1f9e67d15f90a0b684ea653a3019b))

## [1.1.5](https://github.com/kk-spartans/electron/compare/v1.1.4...v1.1.5) (2026-07-30)

### Bug Fixes

- generalize reaction discovery and canvas guidance ([84c2763](https://github.com/kk-spartans/electron/commit/84c2763bbdfdc1bf28f9e89b09dc7353ef955ea8))

## [1.1.4](https://github.com/kk-spartans/electron/compare/v1.1.3...v1.1.4) (2026-07-29)

### Bug Fixes

- persist proximity reaction discovery ([90b332d](https://github.com/kk-spartans/electron/commit/90b332d72e70b3c272d75e598edd409909ac2cbd))

## [1.1.3](https://github.com/kk-spartans/electron/compare/v1.1.2...v1.1.3) (2026-07-29)

### Bug Fixes

- make proximity reactions responsive ([efd725f](https://github.com/kk-spartans/electron/commit/efd725f5616482ae886db216555eaaff7d913b05))

## [1.1.2](https://github.com/kk-spartans/electron/compare/v1.1.1...v1.1.2) (2026-07-29)

### Bug Fixes

- restore canvas selection and history ([d015823](https://github.com/kk-spartans/electron/commit/d015823e59e15a25333b999b57d8b797e668f6e6))

## [1.1.1](https://github.com/kk-spartans/electron/compare/v1.1.0...v1.1.1) (2026-07-29)

### Bug Fixes

- correct reaction balancing and spawning ([93420b6](https://github.com/kk-spartans/electron/commit/93420b63a8168a2dfc48ece66e86d30f16551e47))

# [1.1.0](https://github.com/kk-spartans/electron/compare/v1.0.0...v1.1.0) (2026-07-29)

### Features

- add data-driven reaction tools ([7c751e7](https://github.com/kk-spartans/electron/commit/7c751e74c608afa451661ee2fa53679bd843c48b))

# 1.0.0 (2026-07-28)

### Features

- add automated GitHub releases ([6ef6c1c](https://github.com/kk-spartans/electron/commit/6ef6c1c47ea06b52b84a2493131495e08e43c921))
