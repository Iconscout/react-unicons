const path = require('path')
const fs = require('fs-plus')
const cheerio = require('cheerio')
const upperCamelCase = require('uppercamelcase')

const iconsComponentPath = path.join(process.cwd(), 'icons')
const iconsIndexPath = path.join(process.cwd(), 'index.js')
const typesIndexPath = path.join(process.cwd(), 'index.d.ts')
const typesSharedPath = path.join(process.cwd(), 'unicon.d.ts')
const uniconsConfig = require('@iconscout/unicons/json/line.json')

// Clear Directories
fs.removeSync(iconsComponentPath)
fs.mkdirSync(iconsComponentPath)

const indexJs = []
const indexDts = [`export type { Unicon, UniconProps } from './unicon';`]

// Types shared by every icon. Each icon spreads the other props onto the
// <svg>, so they are the SVG element's attributes. There's no ref: the icons
// don't forward one.
fs.writeFileSync(
  typesSharedPath,
  `import * as React from 'react';

export interface UniconProps extends React.SVGAttributes<SVGSVGElement> {
  /** Fill colour. Default: \`'currentColor'\`. */
  color?: string;
  /** Width and height, in pixels. Default: \`24\`. */
  size?: string | number;
}

export type Unicon = React.FC<UniconProps>;
`,
  'utf-8'
)

uniconsConfig.forEach((icon) => {
  const baseName = `uil-${icon.name}`
  const location = path.join(iconsComponentPath, `${baseName}.js`)
  const name = upperCamelCase(baseName)
  const svgFile = fs.readFileSync(
    path.resolve('node_modules/@iconscout/unicons', icon.svg),
    'utf-8'
  )

  let data = svgFile.replace(/<svg[^>]+>/gi, '').replace(/<\/svg>/gi, '')
  // Get Path Content from SVG
  const $ = cheerio.load(data, {
    xmlMode: true,
  })
  const svgPath = $('path').attr('d')

  const template = `import React from 'react';
import PropTypes from 'prop-types';

const ${name} = ({ color = 'currentColor', size = 24, ...otherProps }) =>
  React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: color,
      ...otherProps
    },
    React.createElement('path', { d: '${svgPath}' })
  );

${name}.propTypes = {
  color: PropTypes.string,
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default ${name};`

  fs.writeFileSync(location, template, 'utf-8')
  fs.writeFileSync(
    path.join(iconsComponentPath, `${baseName}.d.ts`),
    `import type { Unicon } from '../unicon';

declare const ${name}: Unicon;
export default ${name};
`,
    'utf-8'
  )

  // Add it to index.js
  indexJs.push(`export { default as ${name} } from './icons/${baseName}'`)
  indexDts.push(`export { default as ${name} } from './icons/${baseName}';`)
})

fs.writeFileSync(iconsIndexPath, indexJs.join('\n'), 'utf-8')
fs.writeFileSync(typesIndexPath, indexDts.join('\n') + '\n', 'utf-8')

console.log(`Generated ${uniconsConfig.length} icon components.`)
