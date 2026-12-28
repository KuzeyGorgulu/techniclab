import type { VehicleProfile } from './core/types'
import { differential } from './mechanisms/differential'

export const ford:VehicleProfile={
  name:'Ford GT — 42154',
  mechanisms:[differential],
  sources:[
    ['LEGO · Yapım kılavuzu 42154','https://www.lego.com/en-us/service/building-instructions/42154'],
    ['LEGO · Set özellikleri','https://www.lego.com/en-gb/product/2022-ford-gt-42154'],
    ['Ford GT · 2017 Avrupa teknik föyü','https://media.ford.com/content/dam/fordmedia/Europe/en/2017/05/gt_technical_specs_EU.PDF'],
    ['Ford GT · 2022 kullanım kılavuzu','https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2022-Ford-GT-Owners-Manual-version-1_om_EN-US_12_2021.pdf'],
    ['Brickset · Yapım incelemesi','https://brickset.com/article/92030/'],
    ['The Brothers Brick · Mekanizmalar','https://www.brothers-brick.com/2023/02/26/lego-technic-42154-2022-ford-gt-a-budget-supercar-that-doesnt-cut-corners-review/?noamp=mobile']
  ]
}
