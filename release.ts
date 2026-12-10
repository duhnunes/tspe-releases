import vercel from './vercel.json'

// The released TSPE version, read from the download redirects in vercel.json.
// vercel.json is the only place the version is written: TSPE's tools/release.ps1
// rewrites the two download destinations at each release, and this file reads
// them back, so the site cannot show a version other than the one it downloads.
// A destination that does not match, or two that disagree, fails the build.

const PATTERN =
  /^https:\/\/github\.com\/duhnunes\/tspe-releases\/releases\/download\/v(\d+\.\d+\.\d+)\/(TSPE|TSPE-SDK)-(\d+\.\d+\.\d+)\.zip$/

function versionOf(source: string, asset: 'TSPE' | 'TSPE-SDK'): string {
  const redirect = vercel.redirects.find((r) => r.source === source)
  const match = redirect ? PATTERN.exec(redirect.destination) : null
  if (!match || match[2] !== asset || match[1] !== match[3]) {
    throw new Error(`vercel.json: ${source} must redirect to releases/download/v<version>/${asset}-<version>.zip`)
  }
  return match[1]
}

const tspe = versionOf('/download', 'TSPE')
const sdk = versionOf('/sdk', 'TSPE-SDK')
if (tspe !== sdk) {
  throw new Error(`vercel.json: /download is ${tspe} but /sdk is ${sdk}`)
}

/** The released TSPE version, e.g. "0.5.0". */
export const TSPE_VERSION = tspe
/** Site paths that redirect to the release archives. */
export const DOWNLOAD_PATH = '/download'
export const SDK_PATH = '/sdk'
