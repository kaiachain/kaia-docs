const { compareVersions } = require('./version');

// The Proxy Node was retired in Kaia v3.0.0. From that release there are no
// kpn / kpnd (Proxy Node) or kspn / kspnd (Service Chain Proxy Node) packages.
const RETIRED_FROM_V3 = ['kpn', 'kpnd', 'kspn', 'kspnd'];

/**
 * Binaries that have a package for the given release.
 * @param {string[]} binaryNames - Names from the release config (e.g. ['kcn', 'kpn', 'ken'])
 * @param {string} tagName - Release tag (e.g. 'v3.0.1')
 * @returns {string[]} - Names without the ones retired before that release
 */
const availableBinaryNames = (binaryNames, tagName) => {
  if (!binaryNames) return [];
  if (!tagName || compareVersions(tagName, 'v3.0.0') < 0) return binaryNames;
  return binaryNames.filter((name) => !RETIRED_FROM_V3.includes(name));
};

module.exports = { availableBinaryNames };
