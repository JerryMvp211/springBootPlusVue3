export interface DeptQueryParams {
  name?: string
  status?: number
}

export interface DeptTreeItem {
  id: number | string
  name: string
  children?: DeptTreeItem[]
  status?: boolean | number
  sort?: number
  createTime?: string
}
