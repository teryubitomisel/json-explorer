class JSONExplorer {
  constructor(data) {
    this.data = data;
    this.path = [];
  }

  search(query, obj = this.data, currentPath = "") {
    const results = [];
    if (typeof obj === "object" && obj !== null) {
      for (const [key, value] of Object.entries(obj)) {
        const newPath = currentPath ? currentPath + "." + key : key;
        if (key.toLowerCase().includes(query.toLowerCase())) {
          results.push({ path: newPath, value });
        }
        if (typeof value === "string" && value.toLowerCase().includes(query.toLowerCase())) {
          results.push({ path: newPath, value });
        }
        results.push(...this.search(query, value, newPath));
      }
    }
    return results;
  }

  flatten(obj = this.data, prefix = "") {
    const flat = {};
    for (const [key, value] of Object.entries(obj || {})) {
      const newKey = prefix ? prefix + "." + key : key;
      if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        Object.assign(flat, this.flatten(value, newKey));
      } else {
        flat[newKey] = value;
      }
    }
    return flat;
  }

  getByPath(path) {
    return path.split(".").reduce((obj, key) => obj?.[key], this.data);
  }

  stats() {
    const flat = this.flatten();
    const keys = Object.keys(flat);
    return { totalKeys: keys.length, maxDepth: Math.max(...keys.map(k => k.split(".").length)), types: {} };
  }
}

module.exports = { JSONExplorer };
