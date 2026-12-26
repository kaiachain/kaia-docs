import React from 'react';
import { useHistory } from '@docusaurus/router';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

// Newest first. Add a new entry here when a new white paper version is published,
// and move the previous page into docs/kaiatech/kaia-white-paper-archive/.
const VERSIONS = [
  { id: 'v1.4', path: '/kaiatech/kaia-white-paper/', current: true },
  { id: 'v1.3', path: '/kaiatech/kaia-white-paper/v1.3/' },
  { id: 'v1.2', path: '/kaiatech/kaia-white-paper/v1.2/' },
];

export default function WhitePaperVersions({ current }) {
  const history = useHistory();
  const { withBaseUrl } = useBaseUrlUtils();
  const selected = current || VERSIONS[0].id;

  const label = (v) =>
    v.current
      ? `${v.id} (${translate({ id: 'whitePaperVersions.current', message: 'current' })})`
      : `${v.id} (${translate({ id: 'whitePaperVersions.superseded', message: 'superseded' })})`;

  const onChange = (e) => {
    const v = VERSIONS.find((x) => x.id === e.target.value);
    if (v) history.push(withBaseUrl(v.path));
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor="white-paper-version" className={styles.label}>
        {translate({ id: 'whitePaperVersions.label', message: 'Version' })}
      </label>
      <select id="white-paper-version" className={styles.select} value={selected} onChange={onChange}>
        {VERSIONS.map((v) => (
          <option key={v.id} value={v.id}>
            {label(v)}
          </option>
        ))}
      </select>
    </div>
  );
}
