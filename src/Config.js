const ALL_CONFIG = [
  {
    number: '1138411196',
    groupUrl: 'https://qm.qq.com/q/utQdxjnXsQ',
    image: require('./image-qq-1-1138411196.jpg'),
  },
  {
    number: '1090329261',
    groupUrl: 'https://qm.qq.com/q/iGHb2WQk82',
    image: require('./image-qq-2-1090329261.jpg'),
  },
  {
    number: '1093310245',
    groupUrl: 'https://qm.qq.com/q/MHCYP7TmcC',
    image: require('./image-qq-3-1093310245.jpg'),
  },
  {
    number: '1090700413',
    groupUrl: 'https://qm.qq.com/q/W5PN37TjaI',
    image: require('./image-qq-4-1090700413.jpg'),
  },
  {
    number: '1090932776',
    groupUrl: 'https://qm.qq.com/q/vbxr57U8Y8',
    image: require('./image-qq-5-1090932776.jpg'),
  },
  {
    number: '1140897746',
    groupUrl: 'https://qm.qq.com/q/1EkJHF29ri',
    image: require('./image-qq-6-1140897746.jpg'),
  },
  {
    number: '1140899716',
    groupUrl: 'https://qm.qq.com/q/wIKfq3SJ0',
    image: require('./image-qq-7-1140899716.jpg'),
  },
  {
    number: '1140903281',
    groupUrl: 'https://qm.qq.com/q/LlJ2TsaxOe',
    image: require('./image-qq-8-1140903281.jpg'),
  },
  {
    number: '1140899746',
    groupUrl: 'https://qm.qq.com/q/ASYq9O43ug',
    image: require('./image-qq-9-1140899746.jpg'),
  },
  {
    number: '1138419322',
    groupUrl: 'https://qm.qq.com/q/ywSixSaZm8',
    image: require('./image-qq-10-1138419322.jpg'),
  },
]

const HOST_QQ_CONFIG = {
  'localhost': ALL_CONFIG[0],
  'picvix.netlify.app': ALL_CONFIG[3],
  'picviz.netlify.app': ALL_CONFIG[4],
  'picvic.netlify.app': ALL_CONFIG[0],
};

export const BACKUP_QQ_GROUPS = ALL_CONFIG.filter(item => Object.values(HOST_QQ_CONFIG).every(config => config.number !== item.number));

function getQQConfigByHost(hostname) {
  if (typeof hostname === 'string' && HOST_QQ_CONFIG[hostname]) {
    return HOST_QQ_CONFIG[hostname];
  }
  return HOST_QQ_CONFIG['localhost']
}

const _qqConfig = getQQConfigByHost(window.location.hostname);

export const QQ_NAME = 'Picvi分享群';
export const QQ_NUMBER = _qqConfig.number;
export const QQ_GROUP_URL = _qqConfig.groupUrl;
export const QQ_IMAGE = _qqConfig.image;
export const ACCESS_PASSWORD = 'picvi2026';
export const REDIRECT_URL = 'http://picvi.online/';