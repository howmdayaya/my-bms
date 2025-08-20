import request from '@/utils/request'

// 文章分类
// 获取文章分类列表
export const getArticleChannelService = () => {
  return request.get('/my/cate/list')
}

// 新增文章分类
export const addArticleChannelService = (data) => {
  return request.post('/my/cate/add', data)
}

// 编辑文章分类
export const editArticleChannelService = (data) => {
  return request.put('/my/cate/info', data)
}

// 删除文章分类
export const delArticleChannelService = (id) => {
  return request.delete('/my/cate/del', {
    params: {
      id
    }
  })
}

// 文章管理
// 获取文章列表
export const getArticleListService = (params) => {
  return request.get('/my/article/list', {
    params
  })
}


