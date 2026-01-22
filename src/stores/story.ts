//@ts-nocheck
import { defineStore } from 'pinia'

export const useStoryStore = defineStore('story', {
  state: () => ({
    story: {},
    originalStory: {},
    selectedCharacter: null,
    selectedPlotIndex: null,
    selectedScene: null,
    storyIsSet: false,
  }),
  actions: {
    loadStory(story) {
      this.story = story
      this.storyIsSet = true
    },
    deleteStory() {
      this.story = {}
      this.storyIsSet = false
    },
    exportStoryAsJSON() {
      const json = JSON.stringify(this.story, null, 2)
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
      a.download = `${this.story.title || 'story'}.json`
      a.click()
    },
    selectScene(index) {
      this.selectedScene = index
    },
    deselectScene() {
      this.selectedScene = null
    },
    selectPlot(index) {
      this.selectedPlotIndex = index
    },
    deselectPlot() {
      this.selectedPlotIndex = null
    },
    filterScenesByPlot(characterName) {
      let filteredScenes = []
      this.story.acts?.forEach((act) => {
        act.scenes?.forEach(scene => {
          if (scene.characters && scene.characters.includes(characterName)) {
            filteredScenes.push(scene)
          }
        })
      })
      return filteredScenes
    },
    filterAndUpdateScenesByCharacters(charactersArray) {
      if (!this.originalStory || !this.originalStory.acts) {
        this.originalStory = JSON.parse(JSON.stringify(this.story))
      }
      if (charactersArray.length === 0) {
        this.story.acts?.forEach((act, index) => {
          act.scenes = this.originalStory.acts[index].scenes
        })
      } else {
        this.story.acts?.forEach((act, index) => {
          act.scenes = this.originalStory.acts[index].scenes.filter(scene =>
            scene.characters && charactersArray.some(character => scene.characters.includes(character))
          )
        })
      }
    },
  },
})
