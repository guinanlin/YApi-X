import { arrayBufferToBase64File, base64FileToFile } from './utils'
import { IBackgroundHttpResponse, IBackgroundRequest, IBackgroundResponse, IBase64File } from './types'
import { YAPIX } from './consts'

// 声明全局chrome对象
declare const chrome: any

// 简单的工具函数替代vtils
const isPlainObject = (obj: any): obj is Record<string, any> => {
  return obj !== null && typeof obj === 'object' && !Array.isArray(obj)
}

// ==== 提供 HTTP Request 服务 ====
chrome.runtime.onMessage.addListener(
  (request: IBackgroundRequest, _: any, sendResponse: (response: IBackgroundResponse) => any) => {
    (async () => {
      try {
        switch (request.type) {
          case YAPIX.BACKGROUND_HTTP_REQUEST_TYPE:
            if (request.options.headers) {
              request.options.headers[YAPIX.HTTP_HEADERS_KEY] = JSON.stringify(request.options.headers)
            }
            if (request.options.body && isPlainObject(request.options.body) && (request.options.body as any)[YAPIX.FILE_BODY_KEY] === true) {
              const YApiXFileBody = { ...(request.options.body as any) }
              delete YApiXFileBody[YAPIX.FILE_BODY_KEY]
              const formData = new FormData()
              for (const [key, value] of Object.entries(YApiXFileBody)) {
                if (isPlainObject(value) && (value as any)[YAPIX.BASE64_FILE_FLAG] === true) {
                  formData.append(key, base64FileToFile(value as IBase64File))
                }
                else {
                  formData.append(key, value as any)
                }
              }
              request.options.body = formData as any
            }
            const res = await fetch(request.options.url, request.options as RequestInit)
            const responseHeaders = new Headers(res.headers)
            const extraHeaders = responseHeaders.get(YAPIX.HTTP_HEADERS_KEY)
            if (extraHeaders != null) {
              responseHeaders.delete(YAPIX.HTTP_HEADERS_KEY)
              for (const [key, value] of Object.entries(JSON.parse(extraHeaders))) {
                responseHeaders.set(key, value as any)
              }
            }
            // NOTE: Headers 内部使用小写存储键
            const headers: Record<string, string> = {}
            responseHeaders.forEach((value, key) => {
              headers[key] = value
            })
            const arrayBuffer = await res.arrayBuffer()
            const name = 'file'
            const contentType = headers['content-type'] || 'application/octet-stream'
            const base64File = arrayBufferToBase64File(arrayBuffer, name, contentType)
            const { ok, status, statusText } = res
            sendResponse({
              error: null,
              data: { ok, status, statusText, headers, base64File } as IBackgroundHttpResponse,
            })
            break
          default:
            break
        }
      } catch (err: any) {
        sendResponse({
          error: String(err),
        })
      }
    })()
    return true
  },
)

// ==== 初始化 Service Worker ====
chrome.runtime.onInstalled.addListener(() => {
  console.log('YApi-X Chrome Extension installed')
})

// ==== 处理扩展程序启动 ====
chrome.runtime.onStartup.addListener(() => {
  console.log('YApi-X Chrome Extension started')
})
