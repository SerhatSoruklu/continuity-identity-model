PACKAGE_DIR := packages/cim-core

.PHONY: check conformance typecheck pack

check: typecheck conformance

conformance:
	cd $(PACKAGE_DIR) && npm test

typecheck:
	cd $(PACKAGE_DIR) && npm run typecheck

pack:
	cd $(PACKAGE_DIR) && npm pack --dry-run
