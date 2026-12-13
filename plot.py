import json
from datetime import datetime

import matplotlib.dates as mdates
import matplotlib.pyplot as plt
import numpy as np

with open("history/season3/counter_log.jsonl", "r") as file:
    history = [json.loads(line) for line in file]

dates = [datetime.fromisoformat(entry["date"]) for entry in history]
counts = np.array([entry["counter"] for entry in history])

fig = plt.figure(figsize=(12.5, 5.7))
fig.canvas.manager.set_window_title("Counter")

plt.plot(dates, counts, color="tab:purple", linewidth=3)

plt.gca().xaxis.set_major_formatter(mdates.DateFormatter("%d.%m.%Y"))
plt.gca().xaxis.set_major_locator(mdates.AutoDateLocator())

# plt.yscale("log")
# plt.yticks(np.logspace(counts.min(), counts.max(), 10, dtype=int))

plt.yticks(np.linspace(counts.min(), counts.max(), 10, dtype=int))
plt.ylim(top=counts.max() * 1.05)

plt.margins(x=0)
plt.title("Counter")

plt.tight_layout()
plt.show()
