import { type PluginObject } from "vue";
import _Vue from "vue";
import { MessageBox } from "element-ui";

export default function createTypePlugin(): PluginObject<{}> {
  return {
    install: () => {},
  };
}

type MessageBoxOption = Parameters<typeof MessageBox>[0];
type MessageBoxReturn = ReturnType<typeof MessageBox>;

declare function createMessageBox(option?: MessageBoxOption): MessageBoxReturn;

/** 当前登录人所属机构是否为支行（实时读取 loginStore 中的机构 uuid，总行 uuid 为 0000） */
declare function $isBranchOrg(): boolean;

declare module "vue/types/vue" {
  interface Vue {
    createMessageBox: typeof createMessageBox;
    $isBranchOrg: typeof $isBranchOrg;
  }
  interface VueConstructor {}
}
