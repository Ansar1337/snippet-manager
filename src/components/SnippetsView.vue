<script setup>
</script>

<template>
  <div class="group-container">

    <div class="group-header">
      <span class="group-title">Группа N</span>
      <input type="text" placeholder="поиск">
      <button class="btn-close">x</button>
    </div>

    <button class="btn-tag-list">список тэгов</button>

    <div class="snippet-list">

      <div class="snippet-group">
        <div class="snippet-name-row">
          <span>снипет1</span>
          <button class="btn-close">x</button>
        </div>
        <div class="snippet-tags">
          <span class="tag">тэг1</span>
          <span class="tag">тэг2</span>
        </div>
      </div>

      <div class="snippet-group">
        <div class="snippet-name-row">
          <span>снипет2</span>
          <button class="btn-close">x</button>
        </div>
        <div class="snippet-tags">
          <span class="tag">тэг1</span>
          <span class="tag">тэг2</span>
        </div>
      </div>

      <div class="snippet-group">
        <div class="snippet-name-row">
          <span>снипет3</span>
          <button class="btn-close">x</button>
        </div>
        <div class="snippet-tags">
          <span class="tag">тэг1</span>
          <span class="tag">тэг2</span>
        </div>
      </div>

    </div>

    <button class="btn-create">Создать</button>

    <div class="group-footer">
      <button class="btn-back">Назад</button>
    </div>

  </div>
</template>

<style scoped>
.group-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  border: 2px solid darkgray;
  width: 360px;
  gap: 12px;
  padding: 16px;
}

.group-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.group-title {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 10px;
}

.group-header input {
  flex-grow: 1;
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 14px;
}

.group-header input::placeholder {
  color: #888;
}

.btn-tag-list {
  width: 100%;
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 8px;
  font-size: 14px;
  cursor: pointer;
  text-align: center;
}

.snippet-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.snippet-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.snippet-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.snippet-name-row span {
  flex-grow: 1;
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 10px;
  font-size: 14px;
}

.snippet-tags {
  display: flex;
  gap: 6px;
}

.tag {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 3px 10px;
  font-size: 13px;
}

.btn-close {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 9px;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
}

.btn-create {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 14px;
  cursor: pointer;
}

.group-footer {
  display: flex;
  justify-content: center;
  padding-top: 10px;
}

.btn-back {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 8px 40px;
  font-size: 14px;
  cursor: pointer;
}
</style>