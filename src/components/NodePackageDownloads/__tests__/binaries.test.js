const { availableBinaryNames } = require('../utils/binaries');

// You can run by next command
// npx jest src/components/NodePackageDownloads/__tests__/binaries.test.js
describe('availableBinaryNames', () => {
  test('Keeps Proxy Node packages before v3.0.0', () => {
    expect(availableBinaryNames(['kcn', 'kpn', 'ken'], 'v2.2.2')).toEqual(['kcn', 'kpn', 'ken']);
    expect(availableBinaryNames(['kscnd', 'kspnd', 'ksend'], 'v1.0.3')).toEqual(['kscnd', 'kspnd', 'ksend']);
  });

  test('Drops Proxy Node packages from v3.0.0', () => {
    expect(availableBinaryNames(['kcn', 'kpn', 'ken'], 'v3.0.0')).toEqual(['kcn', 'ken']);
    expect(availableBinaryNames(['kcnd', 'kpnd', 'kend'], 'v3.0.1')).toEqual(['kcnd', 'kend']);
    expect(availableBinaryNames(['kscn', 'kspn', 'ksen'], 'v3.1.0')).toEqual(['kscn', 'ksen']);
    expect(availableBinaryNames(['kscnd', 'kspnd', 'ksend'], 'v4.0.0')).toEqual(['kscnd', 'ksend']);
  });

  test('Leaves other packages alone', () => {
    expect(availableBinaryNames(['kbn', 'kgen', 'homi'], 'v3.0.1')).toEqual(['kbn', 'kgen', 'homi']);
    expect(availableBinaryNames(['docker'], 'v3.0.1')).toEqual(['docker']);
  });

  test('Handles a missing list or tag', () => {
    expect(availableBinaryNames(undefined, 'v3.0.1')).toEqual([]);
    expect(availableBinaryNames(['kcn', 'kpn'], undefined)).toEqual(['kcn', 'kpn']);
  });
});
