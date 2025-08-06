/* 公共引入,勿随意修改,修改时需经过确认 */
import Vue from 'vue'
import './element'
import './support'
import './enums'
import './printer'
import './sweetAlert'
import './dataV'
import './awesomeIcon'
import './selectLoadMore'
import './dayjs'
import '@/styles/index.scss'
import '@/icons'
import '@/config/permission'
import '@/utils/errorLog'
import BaseUtil from '@/utils/baseUtil'

import CustomForm from '@/components/Form'
import Flex from '@/components/Flex'
import FlexItem from '@/components/Flex/FlexItem'
import CustomContainer from '@/components/Container'
import CustomFloat from '@/components/Float'
import CustomFloatItem from '@/components/Float/FloatItem'
import CustomHeader from '@/components/Header'
import CardList from '@/components/CardList'
import CustomPanel from '@/components/Panel'
import CustomTable from '@/components/CustomTable'
import CurdPage from '@/components/CurdPage'
import ListPage from '@/components/ListPage'
import Descriptions from '@/components/Descriptions'
import EditDialogBtn from '@/components/EditDialogBtn'
import CustomUpload from '@/components/CustomUpload'
import CustomResult from '@/components/CustomResult'
import EditPassword from '@/components/EditPassword'
import BatchHandler from '@/components/BatchHandler'
import InputSearch from '@/components/InputSearch'
import StatisticsCard from '@/components/StatisticsCard'
import CustomDialog from '@/components/CustomDialog'
import SelectForm from '@/components/SelectForm'
import ReviewUpload from '@/components/ReviewUpload'
import FixedAssetPrinter from '@/components/FixedAssetPrinter'
import CertificateOperation from '@/components/CertificateOperation'
import GaugeOperate from '@/components/GaugeOperate'
import ExamUpload from '@/components/ExamUpload'
import QualityUpload from '@/components/qualityUpload'

Vue.use(BaseUtil)
Vue.component('CustomForm', CustomForm)
Vue.component('Flex', Flex)
Vue.component('FlexItem', FlexItem)
Vue.component('CustomContainer', CustomContainer)
Vue.component('CustomFloat', CustomFloat)
Vue.component('CustomFloatItem', CustomFloatItem)
Vue.component('CustomHeader', CustomHeader)
Vue.component('CardList', CardList)
Vue.component('CustomPanel', CustomPanel)
Vue.component('CustomTable', CustomTable)
Vue.component('CurdPage', CurdPage)
Vue.component('ListPage', ListPage)
Vue.component('CustomDescription', Descriptions)
Vue.component('EditDialogBtn', EditDialogBtn)
Vue.component('CustomUpload', CustomUpload)
Vue.component('CustomResult', CustomResult)
Vue.component('EditPassword', EditPassword)
Vue.component('BatchHandler', BatchHandler)
Vue.component('InputSearch', InputSearch)
Vue.component('StatisticsCard', StatisticsCard)
Vue.component('CustomDialog', CustomDialog)
Vue.component('SelectForm', SelectForm)
Vue.component('ReviewUpload', ReviewUpload)
Vue.component('FixedAssetPrinter', FixedAssetPrinter)
Vue.component('CertificateOperation', CertificateOperation)
Vue.component('GaugeOperate', GaugeOperate)
Vue.component('ExamUpload', ExamUpload)
Vue.component('QualityUpload', QualityUpload)
