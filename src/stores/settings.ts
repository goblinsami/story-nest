//@ts-nocheck
import { defineStore } from 'pinia';
import { CostResult } from '../interfaces/interfaces';
import { maxRegisters } from "../constants/constants.json";
import { v4 as uuidv4 } from 'uuid';
import { positionsConstants } from "../constants/positions";
import { computed } from "vue";

const positions = computed(() => {
  return positionsConstants();
});
export const initialEdidtorWidth = 450;
export const useSettingsStore = defineStore('settings', {
  state: () => ({
    // story: {},
    showPlotChart: true,
    showPieChart: false,
    showEditor: true,
    showReader: false,
    showChartSettings: false,
    showCarousel: false,
    showCarouselScenes: false,
    showGrid: false,
    expandChart: false,
    chartFontSize: 15,
    chartHeight: 80,
    chartwidtht: 80,
    carouselSceneIndex: 0,
    showDebugger: false,
    editSceneMode: false,
    darkMode: false,
    // originalStory: {},
    // selectedCharacter: null,
    // selectedPlotIndex: null,
    // selectedSegmentIndex: null,
    // selectedScene: null,
    showEditorTextModal: false,
    textEditorIsDettached: false,
    textEditorPosition: 'left',
    // storyIsSet: false,
    editorWidth: initialEdidtorWidth,
    isToolTipHidden: true,
    hideSelection: false,
    editorSettings: {
      showSettings: false,
    },
    triggerChangeKey2: 0,
    triggerChangeKey: 0,
    dragModalSettings: {
      w: 350,
      h: 500,
      x: 0,
      y: 0,
      maximixed: false,
      minimized: false,
    },
  }),
  actions: {
    // Funciones de historia movidas a story.ts
    importJSON(event) {
      console.log('importJSON', event)
      const file = event.target.files[0]; // Tomar el primer archivo seleccionado
      if (file && file.type === "application/json") {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const jsonData = JSON.parse(e.target.result);
            console.log(jsonData); // Aquí procesas el JSON como necesites
            this.processJSON(jsonData);
          } catch (error) {
            console.error("Error al parsear el archivo JSON", error);
          }
        };
        reader.readAsText(file); // Leer el archivo como texto
        setTimeout(() => {
          this.triggerChange(); // Asegúrate de añadir la numeración después de cargar la historia
        }, 1);
      } else {
        console.error("Por favor selecciona un archivo JSON válido.");
      }
    },
    dettachWindow() {
      console.log('dettachWindow', this.textEditorIsDettached)
      this.textEditorIsDettached = !this.textEditorIsDettached

      if (!this.textEditorIsDettached) {
        this.editorWidth = initialEdidtorWidth;
        return
      }

      this.editorWidth = 0;

      if (this.textEditorPosition == positions.value.LEFT) {
        this.dragModalSettings.x = 0;
      } else if (this.textEditorPosition == positions.value.RIGHT) {
        this.dragModalSettings.x = window.innerWidth - this.dragModalSettings.w;
      }

    },



    moveToLeft() {
      console.log('moveToRight', positions, positions.value.LEFT, positions.value.RIGHT)

      this.textEditorPosition = positions.value.LEFT;
      this.textEditorIsDettached = false; // Reset dettached state when moving to left
      this.editorWidth = initialEdidtorWidth;

    },
    moveToRight() {
      console.log('moveToRight', positions.value.RIGHT)
      this.textEditorPosition = positions.value.RIGHT;
      this.textEditorIsDettached = false; // Reset dettached state when moving to left
      this.editorWidth = initialEdidtorWidth;
    },
    // Funciones de historia movidas a story.ts

    toggleExpandChart() {
      this.expandChart = !this.expandChart
      if (this.expandChart == true) {
        this.chartHeight = 100
      } else {
        this.chartHeight = 0
      }
    },
    //TOGGLERS
    togglePlotChart() {
      this.showPlotChart = !this.showPlotChart
    },

    toggleShowCarousel() {
      this.showCarousel = !this.showCarousel
    },

    toggleShowGrid() {
      this.showGrid = !this.showGrid
    },

    togglePieChart() {
      this.showPieChart = !this.showPieChart
    },

    toggleShowChartSettings() {
      this.showChartSettings = !this.showChartSettings
    },

    toggleEditor() {
      this.showEditor = !this.showEditor
    },
    toggleReader() {
      this.showReader = !this.showReader
    },

    changePalette(selectedPalette) {
      console.log(selectedPalette)
      this.addColorToActs(selectedPalette)
    },
    consoleCustom(...args) {
      let arrow = '---------------------------------------'
      //  console.log(arrow, '\n', ...args, '\n', arrow);
    },

    // Funciones de historia movidas a story.ts

    // Funciones de historia movidas a story.ts

    // Funciones de historia movidas a story.ts
    triggerChange2() {
      this.triggerChangeKey2 += 1; // Incrementa la clave para forzar la actualización
      console.log('triggerChange', this.triggerChangeKey)
    },
    triggerChange() {
      this.triggerChangeKey += 1; // Incrementa la clave para forzar la actualización
      console.log("📊 triggerChange, Estructura cambiada → regenerar todo");
    },
  },
} );
    // Funciones de historia movidas a story.ts

    /*     addScene(position, act, newScene) {
    
    
          let updatedAct = this.story.acts.find(el => el.title == act.title)
    
          let newElement = {
            title: newScene.title || "Nueva Escena",
            description: newScene.description || "",
            duration: 10,
            plots: [],
            intensity: null,
            collapsed: true,
    
          }
    
    
          if (position == 'down') {
            updatedAct.scenes.push(newElement)
          } else {
            updatedAct.scenes.unshift(newElement)
          }
    
        },
     */

    // Funciones de historia movidas a story.ts

    