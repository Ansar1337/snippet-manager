<script setup>

</script>

<template>
  <div class="snippet-container">

    <div class="snippet-header">
      <input type="text" name="Поиск" placeholder="Поиск...">

      <button class="btn-close">X</button>
    </div>

    <div class="snippet-group">
      <div class="snippet-item">
        <span>Группа1</span>
        <button class="btn-close">X</button>
      </div>

      <div class="snippet-item">
        <span>Новоя группа</span>
        <button class="btn-close">X</button>
      </div>

      <div class="snippet-item">
        <span>Новоя группа тест</span>
        <button class="btn-close">X</button>
      </div>
    </div>

    <div class="controls">
      <button class="btn-create">Создать</button>

      <div class="utils">
        <button class="btn-util">Экспорт</button>
        <button class="btn-util">Импорт</button>
      </div>

    </div>
  </div>
</template>

<style scoped>
.snippet-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  border: 2px solid;
  width: 300px;
  gap: 10px;
  padding: 10px;
}

.snippet-header {
  /* padding: 20px 20px;*/
  display: flex;
  gap: 5px;
}

.snippet-group {
  /* padding: 50px 50px;*/
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15px;
}

.snippet-item {
  display: flex;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  /* padding: 20px 20px;*/
}

.utils {
  display: flex;
  gap: 7px;
}

input, span {
  flex-grow: 1;
}

input, button {
  border: 1px solid darkgray;
  border-radius: 5px;
  padding: 5px;
}

.btn-util {
  flex-grow: 0.5;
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
</style>