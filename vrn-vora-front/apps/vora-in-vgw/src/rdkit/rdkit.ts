/**
 * Below HTML must be included in the HTML file to load RDKit
 * <script src="https://unpkg.com/@rdkit/rdkit/dist/RDKit_minimal.js"></script>
 * <script src="https://cdn.jsdelivr.net/npm/@rdkit/rdkit/dist/RDKit_minimal.js"></script>
 *
 * 1. For Production, `vgw_vora/templates/vora/vora_base_molstar.html`
 * 2. For Development, `vgw_vora/vrn-vora-front/apps/vora-in-vgw/index.html`
 *
 * '@rdkit/rdkit' npm package is used to provide TypeScript types. (devDependency)
 */
const rdkit = await window.initRDKitModule()

export { rdkit }
