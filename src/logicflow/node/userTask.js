import { HtmlNode, HtmlNodeModel } from '@logicflow/core'
import Vue from 'vue'
import Connect from './Connect.vue'

class OrderRectNode extends HtmlNode {
  setHtml(rootEl) {
    const { properties } = this.props.model
    console.log('item:', properties.percent)
    const el = document.createElement('div')
    rootEl.innerHTML = ''
    rootEl.appendChild(el)
    const Profile = Vue.extend({
      render: function (h) {
        return h(Connect, {
          props: {
            percent: properties.percent,
            workReport: properties.workReport,
            procedureName: properties.procedureName
          }
        })
      }
    })
    new Profile().$mount(el)
  }
}

class OrderRect extends HtmlNodeModel {
  initNodeData(data) {
    super.initNodeData(data)
    this.width = 150
  }

  getNodeStyle() {
    const style = super.getNodeStyle()
    return style
  }
}

export default {
  type: 'orderRect',
  view: OrderRectNode,
  model: OrderRect
}
