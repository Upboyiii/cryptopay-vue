import Vue from 'vue'
import VueI18n from 'vue-i18n'
import ptBR from './locale/pt-BR.json'
import enUS from './locale/en-US.json'

Vue.use(VueI18n)

const i18n = new VueI18n({
  locale: localStorage.getItem('cryptopagLanguage') || 'pt-BR',
  messages: {
    'pt-BR': ptBR,
    'en-US': enUS
  },
  silentTranslationWarn: true
})

export default i18n


