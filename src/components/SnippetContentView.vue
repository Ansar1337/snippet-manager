<script setup>
</script>

<template>
  <div class="snippet-container">

    <div class="snippet-info">
      <span class="snippet-title">Сниппет N</span>

      <div class="tag-section">
        <select name="dropdown" class="tag-dropdown">dropdown тэгов

          <option value="" selected>Выбрать тэг</option>
          <option value="tag1">tag1</option>
          <option value="tag2">tag2</option>
          <option value="new">создать новый</option>

        </select>
    </div>

<!--      <button class="btn-create-tag">создать новый</button>-->
    </div>

    <textarea class="snippet-content" placeholder="контент"></textarea>

    <button class="btn-copy">Копировать</button>

    <div class="snippet-footer">
      <button class="btn-back">Назад</button>
    </div>

  </div>
</template>

<style scoped>
.snippet-container {
  display: flex;
  flex-direction: column;
  margin: auto;
  border: 2px solid darkgray;
  width: 360px;
  gap: 12px;
  padding: 16px;
}

.snippet-title {
  align-self: flex-start;
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 14px;
}

.snippet-info {
  display: flex;
  gap: 10px;
}

.snippet-content {
  width: 100%;
  height: 180px;
  border: 1px solid darkgray;
  border-radius: 4px;
  font-size: 14px;
}

.tag-section {
  flex-grow: 1;
}

.tag-dropdown {
  padding: 10px;
  text-align: center;
  cursor: pointer;
  width: 100%;
}

.btn-create-tag {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 5px 12px;
  font-size: 13px;
  cursor: pointer;
}

.btn-copy {
  border: 1px solid darkgray;
  border-radius: 4px;
  padding: 6px 16px;
  font-size: 14px;
  cursor: pointer;
}

.snippet-footer {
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