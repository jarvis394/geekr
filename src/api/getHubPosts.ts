import makeRequest from './makeRequest'
import { AuthorizedRequestParams, Posts } from '../interfaces'
import { Mode } from 'src/config/constants'

export const modeParams = {
  all: { sort: 'all' },
  top0: { sort: 'all', score: '0' },
  top10: { sort: 'all', score: '10' },
  top25: { sort: 'all', score: '25' },
  top50: { sort: 'all', score: '50' },
  top100: { sort: 'all', score: '100' },
  daily: { period: 'daily', sort: 'all' },
  weekly: { period: 'weekly', sort: 'all' },
  monthly: { period: 'monthly', sort: 'all' },
  yearly: { period: 'yearly', sort: 'all' },
  alltime: { period: 'alltime', sort: 'all' },
}

interface Params {
  mode: Mode
  page: number
  alias: string
  authData?: AuthorizedRequestParams
}

export default async ({ mode, page, alias, authData }: Params) =>
  await makeRequest<Posts>({
    path: 'articles',
    version: 2,
    params: {
      queryType: 'hubs',
      ...modeParams[mode],
      page: page.toString(),
      hub: alias,
    },
    authData,
  })
