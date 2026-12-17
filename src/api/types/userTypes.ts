import type { ListParams } from '@/api/types'

/** 获取系统用户分页列表参数*/
export interface GetSysUserListParamsType extends ListParams {
    username?: string
    nickname?: string
    phone?: string
    roleId?: number
    deptId?: number
    status?: number
    createStartTime?: string
    createEndTime?: string
}

/** 系统用户分页行 */
export interface SysUserListItem {
    id: number | string
    username: string,
    nickname: string,
    salt: string,
    phone: string,
    email: string,
    gender: number,
    head: string,
    status: boolean,
    deptId: number,
    createTime: string,
    updateTime: string
}

/** 获取系统用户分页列表返回数据*/
export interface GetSysUserListResult {
    list: SysUserListItem[]
    total: number
}

/** 修改个人信息提交数据类型*/
export type updateUserParamsType = {
    id: string,
    nickname: string,
    phone: string,
    email: string,
    head:NullType<string>,
    gender: NullType<number>,
}

/** 修改用户密码提交数据类型*/
export type updatePasswordParamsType = {
    id: string,
    oldPassword: string,
    password: string,
    confirmPassword: string,
}
