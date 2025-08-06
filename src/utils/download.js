export function download(data, fileName) {
  let blob = new Blob([data], {
    type: 'application/vnd.ms-excel'
  })
  let a = document.createElement('a')
  document.body.appendChild(a)
  a.style = 'display: none'
  let url = window.URL.createObjectURL(blob)
  a.href = url
  a.download = fileName
  a.click()
  a.remove()
  window.URL.revokeObjectURL(url)
}
