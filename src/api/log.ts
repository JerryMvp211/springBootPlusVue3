import {http} from '@/utils/http'
import type { GetSysLogListParamsType, GetSysLogListResult, SysLogDetail } from '@/api/types/logTypes'

enum Api {
    getSysLogList = '/sysLog/getSysLogList',
    getSysLog = '/sysLog/getSysLog/',
  
}
/** 日志*/
// 操作日志分页列表
export function getSysLogList(data: GetSysLogListParamsType) {
    return http.post<GetSysLogListResult>(Api.getSysLogList, data)
}
// 操作日志详情
export function getSysLog(id:string|number) {
    return http.post<SysLogDetail>(Api.getSysLog+id)
}
