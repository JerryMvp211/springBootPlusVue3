import type { ListParams } from '@/api/types'

export interface GetSysRoleListParamsType extends ListParams {
  name?: string
  code?: string
  status?: number
}

export interface SysRoleListItem {
  id: number | string
  name: string
  code: string
  status: boolean
}

export interface SysRoleOption {
  id: number | string
  name: string
}

export interface GetSysRoleListResult {
  list: SysRoleListItem[]
  total: number
}
