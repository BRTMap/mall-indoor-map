import { snapshotAdapter } from './snapshot';
// axios
import axios from "axios";
// i18n
import i18n from "@/i18n";
// service URL
import Config from "@/config";

// instance
const instance = axios.create({
  adapter: snapshotAdapter(axios.defaults.adapter),
  baseURL: Config.serviceURL
});

// before
instance.interceptors.request.use(async config => {
  // language
  config.headers['Content-Language'] = i18n.global.locale;
  //
  return config;
}, function (error) {
  return Promise.reject(error);
});
// after
instance.interceptors.response.use(response => {
  // 只返回响应数据
  return response.data;
}, error => {
  // 在提取响应正文前判断 HTTP 状态，文件服务的 404 正文可能是 XML。
  if (error.config?.ignoreNotFound && error.response?.status === 404) return null;
  return Promise.reject(error.response?.data || error);
});

export function getOptionalOnlineResource(url) {
  return instance.get(url, {
    adapter: axios.defaults.adapter,
    ignoreNotFound: true,
  });
}

// export instance
export default instance;
