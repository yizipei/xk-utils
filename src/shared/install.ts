import { PluginObject, VueConstructor } from 'vue';

export interface InstallableComponent {
  name?: string;
}

export function createInstaller(
  components: Array<InstallableComponent | VueConstructor>
): PluginObject<never> {
  return {
    install(Vue: VueConstructor) {
      components.forEach((component) => {
        if (component && component.name) {
          Vue.component(component.name, component as VueConstructor);
        }
      });
    }
  };
}
