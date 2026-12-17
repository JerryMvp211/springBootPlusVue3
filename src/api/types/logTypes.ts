import type { ListParams } from '@/api/types'

export interface GetSysLogListParamsType extends ListParams {
  moduleName?: string
  requestUrl?: string
  logName?: string
  username?: string
  logType?: number
  responseSuccess?: boolean
  requestIp?: string
  createStartTime?: string
  createEndTime?: string
}

export interface SysLogListItem {
  id: number | string
  moduleName: string
  requestMethod: string
  requestUrl: string
  logName: string
  logType: number
  responseSuccess: boolean
  username: string
  requestIp: string
  diffTimeDesc: string
  createTime: string
}

export interface GetSysLogListResult {
  list: SysLogListItem[]
  total: number
}

export interface SysLogDetail extends SysLogListItem {
  traceId: string
  ipAreaDesc: string
  requestParam: string
  responseCode: string | number
  responseMessage: string
  isMobile: boolean
  platformName: string
  browserName: string
  requestTime: string
  responseTime: string
  exceptionName: string
  exceptionMessage: string
}
