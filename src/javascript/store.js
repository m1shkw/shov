let effectsStore = {}
let channelsStore = {}

function getEffectsStoreItem(key) {
  return effectsStore[key]
}

function updateEffectsStoreItem(key, value) {
  effectsStore[key] = value
}

function getChannelsStoreItem(key) {
  return channelsStore[key]
}

function updateChannelsStoreItem(key, value) {
  channelsStore[key] = value
}

export {
  getEffectsStoreItem,
  updateEffectsStoreItem,
  getChannelsStoreItem,
  updateChannelsStoreItem
}
