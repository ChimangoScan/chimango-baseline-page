/* Facts of "A Uniform Random-Sample Security Measurement of Docker Hub Images" (SBSeg 2026,
   DOI 10.5753/sbseg.2026.28933). Values copied from the camera-ready LaTeX (main.tex of submission 28933);
   "src" says where. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'chimango-baseline',
    title: 'A Uniform Random-Sample Security Measurement of Docker Hub Images',
    venue: 'SBSeg 2026',
    doi: '10.5753/sbseg.2026.28933',
    url: 'https://doi.org/10.5753/sbseg.2026.28933',
    code: 'https://github.com/ChimangoScan/chimango-baseline',
    page: 'https://chimangoscan.github.io/chimango-baseline-page/',
    bibtex: "@inproceedings{kapelinski2026typical,\n  author    = {Cristhian Kapelinski and Diego Kreutz},\n  title     = {A Uniform Random-Sample Security Measurement of Docker Hub Images},\n  booktitle = {Anais do XXVI Simp{\\'o}sio Brasileiro de Ciberseguran{\\c{c}}a},\n  location  = {Arma{\\c{c}}{\\~a}o dos B{\\'u}zios/RJ},\n  year      = {2026},\n  pages     = {1422--1428},\n  publisher = {SBC},\n  address   = {Porto Alegre, RS, Brasil},\n  doi       = {10.5753/sbseg.2026.28933},\n  url       = {https://sol.sbc.org.br/index.php/sbseg/article/view/44371}\n}"
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' }
  ],
  sample: {                         // src: Methodology, Sampling frame and draw
    frame: 12716568, frameMillions: 12.7, drawn: 4800, scanned: 2879, scanners: 6, arch: 'amd64',
    scannerNames: ['Syft', 'Trivy', 'Grype', 'OSV-Scanner', 'Dockle', 'TruffleHog'],   // src: Methodology, Scanners
    vulnScanners: ['Trivy', 'Grype', 'OSV-Scanner']                                    // the three that report package vulnerabilities
  },
  reach: {                          // src: Results, Reachability
    scannedPct: 60.0, scanned: 2879, noLatestPct: 34.9, noLatest: 1673, medianLastPush: 2023,
    others: 248, unpullable: 113, denied: 42, otherArch: 36, didNotFinish: 57,
    unpullableKinds: { legacy: 48, oci: 28, other: 37 }
  },
  compare: {                        // src: Table 2 (random vs exposure-ranked), same pipeline
    randomImages: 2879, rankedImages: 52895,
    critical: { random: 94.4, ranked: 93.4, p: '0.03' },
    high:     { random: 96.1, ranked: 95.5, p: '0.15' },
    any:      { random: 96.8, ranked: 96.3, p: '0.23' },
    secrets:  { random: 82.4, ranked: 76.9, p: '<0.001' },
    nonCredentials: { random: 99.5, ranked: 99.7, p: '0.48' },
    medianVulns: { random: 947, ranked: 885 }
  },
  tools: {                          // src: Results, Tooling, base images, and hardening
    onlyOnePct: 70.5, allThreePct: 11.1, vulnScannersCount: 3
  },
  secrets: {                        // src: Results, False positives in secret detection
    flaggedPct: 82.4, labeled: 1100, genuine: 5, rawDetections: 169528, falsePositivePct: 99.5, ciLow: 98.9, ciHigh: 99.8,
    genuinePct: 0.45,
    kinds: [                        // src: Figure 3(c), share of sampled detections (%)
      { id: 'hash', pct: 60 }, { id: 'placeholder', pct: 18 }, { id: 'lock', pct: 7 },
      { id: 'binary', pct: 7 }, { id: 'fixture', pct: 5 }, { id: 'barehash', pct: 2 }
    ]
  },
  related: [
    { title: 'Vulnerabilities, Secrets and Misconfiguration in the Highest-Exposure Docker Hub Images', venue: 'arXiv 2026',
      paper: 'https://arxiv.org/abs/2608.02669', page: 'https://chimangoscan.github.io/chimangoscan-page/', code: 'https://github.com/ChimangoScan/chimangoscan' },
    { title: 'A Multi-Scanner Census of the Linux Operating-System Base Images of Docker Hub', venue: 'SBSeg 2026',
      paper: 'https://chimangoscan.github.io/os-census-page/assets/paper/os-census.pdf', page: 'https://chimangoscan.github.io/os-census-page/', code: 'https://github.com/ChimangoScan/os-census' },
    { title: 'CryptoCensus: Cryptographic Posture and Post-Quantum Readiness of Docker Hub', venue: 'SBSeg 2026 (WTICG)',
      paper: 'https://cristhiankapelinski.github.io/cryptocensus-page/assets/paper/cryptocensus.pdf', page: 'https://cristhiankapelinski.github.io/cryptocensus-page/', code: 'https://github.com/CristhianKapelinski/cryptocensus' }
  ]
};
