import { lazy } from 'react'

export const models = [
  {
    id: 'ford-gt',
    name: 'Ford GT',
    set: '42154',
    series: 'LEGO® TECHNIC',
    scale: '1:12',
    mechanismCount: 7,
    image: '/ford-gt-42154.png',
    Workspace: lazy(() => import('./Workspace')),
  },
]
