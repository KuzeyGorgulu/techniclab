import { type Language, localize } from './i18n/messages'
import { ui as messages } from './i18n/ui'
import type { VehicleProfile } from './core/types'
import { differential } from './mechanisms/differential'

import { engine } from './mechanisms/engine'
import { steering } from './mechanisms/steering'

import { wing } from './mechanisms/wing'

import { drivetrain } from './mechanisms/drivetrain'
import { suspension } from './mechanisms/suspension'
import { chassis } from './mechanisms/chassis'

function ford(language: Language): VehicleProfile {
  const ui = localize(messages, language)
  return {
    name: 'Ford GT — 42154',
    mechanisms: [differential, engine, steering, suspension, drivetrain, wing, chassis].map((create) =>
      create(language),
    ),
    sources: [
      [ui.legoManual, 'https://www.lego.com/en-us/service/building-instructions/42154'],
      [ui.legoSet, 'https://www.lego.com/en-gb/product/2022-ford-gt-42154'],
      [
        ui.fordSpecs,
        'https://media.ford.com/content/dam/fordmedia/Europe/en/2017/05/gt_technical_specs_EU.PDF',
      ],
      [
        ui.fordManual,
        'https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2022-Ford-GT-Owners-Manual-version-1_om_EN-US_12_2021.pdf',
      ],
      [ui.brickset, 'https://brickset.com/article/92030/'],
      [
        ui.brothers,
        'https://www.brothers-brick.com/2023/02/26/lego-technic-42154-2022-ford-gt-a-budget-supercar-that-doesnt-cut-corners-review/?noamp=mobile',
      ],
    ],
  }
}

export const profiles = { en: ford('en'), tr: ford('tr') }
