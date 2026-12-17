export interface SidebarMenuMeta {
    title: string;
    icon?: string;
    isLink?: boolean;
    linkUrl?: string;
}

export interface childrenType {
    path: string;
    children?: childrenType[];
    meta: SidebarMenuMeta;
}
