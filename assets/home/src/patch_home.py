import json, os, re, shutil, sys

ROOT = sys.argv[1]  # e.g. /tmp/fh
SC = f'{ROOT}/packages/site-code'
COMP = f'{SC}/src/extensions/site/components/home-landing'
HOME = f'{ROOT}/packages/site-app/src/pages/(home)'
SRC = '/tmp/hl-src'

# 1. component files
os.makedirs(COMP, exist_ok=True)
for f in os.listdir(SRC):
    if f.endswith(('.tsx', '.ts', '.css')):
        shutil.copy(f'{SRC}/{f}', f'{COMP}/{f}')

# 2. register extension
ext = f'{SC}/src/extensions.ts'
s = open(ext).read()
if 'homeLanding' not in s:
    s = s.replace("import seoFunctions", "import homeLanding from './extensions/site/components/home-landing/home-landing.extension.ts';\n\nimport seoFunctions", 1)
    s = s.replace('.use(seoFunctions)', '.use(seoFunctions).use(homeLanding)', 1)
    open(ext, 'w').write(s)

# 3. package export
pj = f'{SC}/package.json'
p = json.load(open(pj))
p['exports']['./HomeLanding'] = './src/extensions/site/components/home-landing/component.tsx'
json.dump(p, open(pj, 'w'), indent=2)

# 4. home structure: keep Page data, header and footer; one section with the component
st = f'{HOME}/structure.jsx'
os.makedirs('/tmp/home-backup', exist_ok=True)
for f in ('structure.jsx', 'layout.css', 'style.css'):
    if os.path.exists(f'/tmp/home-backup/{f}'):
        shutil.copy(f'/tmp/home-backup/{f}', f'{HOME}/{f}')
    else:
        shutil.copy(f'{HOME}/{f}', f'/tmp/home-backup/{f}')
s = open(st).read()
start = s.index('export const Structure')
head_end = s.index('backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}')
head_end = s.index('\n    >', head_end) + len('\n    >')
imports = """import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'
import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'
import HomeLanding from '@site/site-code/HomeLanding'
import { Page } from '@wix/origami-system-components/Page'
import { Section } from '@wix/origami-system-components/Section'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'

"""
body = """
        <Section id="comp-hland01" className="comp-hland01">
            <InternalContainer
                id="comp-hland011"
                className="comp-hland011"
                backgroundLayer={[<Background id="comp-hland02" className="comp-hland02" />]}
            >
                <HomeLanding id="comp-hland03" className="comp-hland03" />
            </InternalContainer>
        </Section>
    </Page>
)
"""
open(st, 'w').write(imports + s[start:head_end] + body)

# 5. layout + style
def rules(ref, pad):
    return f""".comp-hland01 {{
    --spx-ref-width: {ref};
    --spx-resolver-type: scale;
    width: auto;
    height: auto;
    min-width: 0px;
    min-height: 0px;
    grid-row: 2 / 3;
    grid-column: 1 / 2;
    position: relative;
    align-self: stretch;
    justify-self: stretch
}}
.comp-hland011 {{
    --spx-ref-width: {ref};
    --spx-resolver-type: scale;
    width: 100%;
    min-height: --spx(0);
    @origami-target internal-container-content-wrapper {{
        position: relative;
        display: grid;
        grid-template-columns: minmax(0px, 1fr);
        grid-template-rows: auto;
        row-gap: --spx(0);
        column-gap: --spx(0);
        padding-top: --spx(0);
        padding-bottom: --spx(0);
        padding-left: --spx(0);
        padding-right: --spx(0)
    }}
}}
.comp-hland03 {{
    --spx-ref-width: {ref};
    --spx-resolver-type: scale;
    width: 100%;
    height: auto;
    min-width: 0px;
    grid-row: 1 / 2;
    grid-column: 1 / 2;
    position: relative;
    align-self: start;
    justify-self: start
}}
.comp-hland02 {{
    --spx-ref-width: {ref};
    --spx-resolver-type: scale;
    width: auto;
    height: auto;
    position: relative;
    align-self: stretch;
    justify-self: stretch;
    grid-row: 1 / -1;
    grid-column: 1 / -1
}}
"""
lay = open(f'{HOME}/layout.css').read()
if 'comp-hland01' not in lay:
    lay += '\n' + rules(1280, 0) + '@media (--variants-mqxfr2bo1) {\n' + rules(390, 0) + '}\n'
    open(f'{HOME}/layout.css', 'w').write(lay)
sty = open(f'{HOME}/style.css').read()
if 'comp-hland02' not in sty:
    sty += '\n.comp-hland02 {\n    --backgroundColor: #fffbf2;\n    --backgroundImage: none;\n    --backgroundColorOpacity: 1\n}\n'
    open(f'{HOME}/style.css', 'w').write(sty)
print('patched', ROOT)
