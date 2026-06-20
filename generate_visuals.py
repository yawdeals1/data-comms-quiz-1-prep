from pathlib import Path
import math

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import (
    Arc,
    Circle,
    Ellipse,
    FancyArrowPatch,
    Polygon,
    Rectangle,
)


OUT_DIR = Path(__file__).resolve().parent / "visuals"
DPI = 150

plt.rcParams.update({
    "figure.facecolor": "white",
    "axes.facecolor": "white",
    "savefig.facecolor": "white",
    "font.size": 12,
    "axes.titlesize": 16,
    "axes.labelsize": 13,
    "xtick.labelsize": 11,
    "ytick.labelsize": 11,
})


def save(fig, name):
    fig.savefig(OUT_DIR / name, dpi=DPI, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def clean_axis(ax, xlim=(0, 1), ylim=(0, 1), equal=True):
    ax.set_xlim(*xlim)
    ax.set_ylim(*ylim)
    if equal:
        ax.set_aspect("equal", adjustable="box")
    ax.axis("off")


def add_box(ax, xy, w, h, text, fc="#eef5ff", ec="#1f4e79", fontsize=12):
    box = Rectangle(xy, w, h, facecolor=fc, edgecolor=ec, linewidth=1.8)
    ax.add_patch(box)
    ax.text(xy[0] + w / 2, xy[1] + h / 2, text, ha="center", va="center",
            fontsize=fontsize, fontweight="bold", wrap=True)
    return box


def add_arrow(ax, start, end, text=None, text_offset=(0, 0), ms=16, lw=1.8):
    arrow = FancyArrowPatch(start, end, arrowstyle="-|>", mutation_scale=ms,
                            linewidth=lw, color="#222222")
    ax.add_patch(arrow)
    if text:
        mx = (start[0] + end[0]) / 2 + text_offset[0]
        my = (start[1] + end[1]) / 2 + text_offset[1]
        ax.text(mx, my, text, ha="center", va="center", fontsize=10,
                bbox=dict(boxstyle="round,pad=0.18", facecolor="white", edgecolor="none"))
    return arrow


def add_double_arrow(ax, start, end, text=None, text_offset=(0, 0), ms=15, lw=1.6,
                      patchA=None, patchB=None):
    arrow = FancyArrowPatch(start, end, arrowstyle="<->", mutation_scale=ms,
                            linewidth=lw, color="#333333",
                            patchA=patchA, patchB=patchB, shrinkA=8, shrinkB=8)
    ax.add_patch(arrow)
    if text:
        mx = (start[0] + end[0]) / 2 + text_offset[0]
        my = (start[1] + end[1]) / 2 + text_offset[1]
        ax.text(mx, my, text, ha="center", va="center", fontsize=10,
                bbox=dict(boxstyle="round,pad=0.16", facecolor="white", edgecolor="none"))
    return arrow


def draw_01_timeline():
    fig, ax = plt.subplots(figsize=(14, 5.2))
    ax.set_title("Telecommunications History Timeline", pad=18, fontweight="bold")
    ax.set_xlim(1800, 1945)
    ax.set_ylim(-1.25, 1.45)
    ax.set_yticks([])
    for spine in ["left", "right", "top"]:
        ax.spines[spine].set_visible(False)
    ax.spines["bottom"].set_position(("data", 0))
    ax.set_xlabel("Year")
    ax.set_xticks([1800, 1820, 1840, 1860, 1880, 1900, 1920, 1940])

    ax.annotate("", xy=(1940, 0), xytext=(1800, 0),
                arrowprops=dict(arrowstyle="->", lw=2, color="#333333"))
    ax.axvspan(1800, 1837, ymin=0.43, ymax=0.57, color="#f1f1f1", zorder=0)
    ax.text(1817, -0.78,
            "Pre-industrial age\nLine-of-sight signaling: smoke signals,\n"
            "semaphore flags, torch signaling, heliograph\n"
            "(slow, poor integrity, high error rate)",
            ha="center", va="center", fontsize=11,
            bbox=dict(boxstyle="round,pad=0.45", facecolor="#fff7e6", edgecolor="#b57f00"))

    milestones = [
        (1837, "Telegraph invented\n(Morse)", 0.76),
        (1876, "Telephone invented\n(Alexander Graham Bell)", 1.02),
        (1878, "First telephone exchange opens\n(New Haven, Connecticut)", -0.76),
        (1935, "Frequency Modulation (FM)\ndemonstrated (Edwin Armstrong)", 0.76),
    ]
    for year, label, y in milestones:
        ax.plot(year, 0, "o", ms=9, color="#0b5cad")
        ax.vlines(year, 0, y * 0.72, colors="#0b5cad", linewidth=1.6)
        ax.text(year, y, f"{year}\n{label}", ha="center", va="center", fontsize=11,
                bbox=dict(boxstyle="round,pad=0.35", facecolor="#eef5ff", edgecolor="#0b5cad"))
    save(fig, "01_telecom_history_timeline.png")


def draw_02_telecom_system():
    fig, ax = plt.subplots(figsize=(19, 7))
    clean_axis(ax, (0, 1), (0, 1), equal=False)
    ax.set_title("Building Blocks of a Telecommunication System", pad=20, fontweight="bold", fontsize=18)
    labels = ["Input\nmessage", "Input\ntransducer", "Transmitter", "Channel",
              "Receiver", "Output\ntransducer", "Output\nmessage"]
    xs = np.linspace(0.025, 0.875, len(labels))
    w, h, y = 0.095, 0.22, 0.32
    for x, label in zip(xs, labels):
        add_box(ax, (x, y), w, h, label, fontsize=11)
    signal_labels = {
        1: "Input\nsignal",
        2: "Transmitted\nsignal",
        3: "Received\nsignal",
        4: "Output\nsignal",
    }
    mid = y + h / 2
    for i in range(len(labels) - 1):
        start = (xs[i] + w, mid)
        end = (xs[i + 1], mid)
        add_arrow(ax, start, end)
        label = signal_labels.get(i)
        if label:
            label_x = (start[0] + end[0]) / 2
            ax.text(label_x, y + h + 0.12, label, ha="center", va="bottom",
                    fontsize=9.5, color="#444444")
    # Distortion and noise feeding into the Channel block
    cx = xs[3] + w / 2
    nb_w, nb_h = 0.14, 0.12
    add_box(ax, (cx - nb_w / 2, 0.05), nb_w, nb_h, "Distortion\nand noise",
            fc="#fff0f0", ec="#a33", fontsize=10)
    add_arrow(ax, (cx, 0.05 + nb_h), (cx, y), "impairments", text_offset=(0.10, 0), ms=14)
    save(fig, "02_building_blocks_telecom_system.png")


def draw_03_data_comm_circuit():
    fig, ax = plt.subplots(figsize=(17, 7))
    clean_axis(ax, (0, 1), (0, 1), equal=False)
    ax.set_title("Data Communication Circuit", pad=20, fontweight="bold", fontsize=18)
    labels = ["Source", "Transmitter", "Transmission\nMedium", "Receiver", "Destination"]
    xs = np.linspace(0.04, 0.80, len(labels))
    w, h, y = 0.16, 0.20, 0.46
    captions = {
        "Transmitter": "encodes info into\nelectromagnetic signals\n(e.g. modem: digital->analog)",
        "Transmission\nMedium": "wireless or physical\n(metallic / optical\nfiber cable)",
        "Receiver": "converts signal back\nto usable form\n(e.g. modem: analog->digital)",
    }
    for x, label in zip(xs, labels):
        add_box(ax, (x, y), w, h, label, fontsize=12)
        if label in captions:
            ax.text(x + w / 2, y - 0.05, captions[label], ha="center", va="top",
                    fontsize=9.5, color="#333333")
    for i in range(len(labels) - 1):
        add_arrow(ax, (xs[i] + w, y + h / 2), (xs[i + 1], y + h / 2))
    save(fig, "03_data_communication_circuit.png")


def draw_04_antenna_grid():
    fig, axes = plt.subplots(2, 3, figsize=(15, 9))
    fig.suptitle("Common Antenna Categories", fontsize=18, fontweight="bold", y=0.98)
    panels = [
        ("Wire\n(dipole, monopole, loop, helix)", "Simple radio links", "wire"),
        ("Aperture\n(horn, waveguide opening)", "Microwave feeds", "aperture"),
        ("Reflector\n(parabolic, corner reflector)", "Satellite / radar", "reflector"),
        ("Lens\n(convex / concave lens shapes)", "Beam focusing", "lens"),
        ("Array\n(Yagi-Uda, patch array)", "Gain and steering", "array"),
        ("Microstrip\n(rectangular / circular patch)", "Compact devices", "microstrip"),
    ]
    for ax, (title, caption, kind) in zip(axes.flat, panels):
        clean_axis(ax, (0, 1), (0, 1))
        for spine in ax.spines.values():
            spine.set_visible(True)
            spine.set_edgecolor("#cccccc")
        if kind == "wire":
            ax.plot([0.18, 0.46], [0.55, 0.55], lw=4, color="#1f4e79")
            ax.plot([0.54, 0.82], [0.55, 0.55], lw=4, color="#1f4e79")
            ax.add_patch(Circle((0.50, 0.55), 0.035, fc="#333333"))
            ax.add_patch(Circle((0.50, 0.55), 0.22, fill=False, ec="#7aa6d8", lw=2))
        elif kind == "aperture":
            ax.add_patch(Polygon([[0.25, 0.37], [0.66, 0.48], [0.66, 0.70], [0.25, 0.81]],
                                 closed=True, fc="#dff0ff", ec="#1f4e79", lw=2))
            ax.add_patch(Rectangle((0.18, 0.50), 0.1, 0.18, fc="#1f4e79"))
            ax.add_patch(Arc((0.76, 0.59), 0.18, 0.34, theta1=-60, theta2=60, lw=2, ec="#7aa6d8"))
        elif kind == "reflector":
            ax.add_patch(Arc((0.42, 0.55), 0.52, 0.7, theta1=-65, theta2=65, lw=4, ec="#1f4e79"))
            ax.add_patch(Circle((0.65, 0.55), 0.035, fc="#333333"))
            ax.plot([0.45, 0.65], [0.35, 0.55], color="#777777")
            ax.plot([0.45, 0.75], [0.75, 0.60], color="#777777")
            ax.arrow(0.66, 0.55, 0.18, 0, head_width=0.035, head_length=0.035, fc="#7aa6d8", ec="#7aa6d8")
        elif kind == "lens":
            ax.add_patch(Ellipse((0.50, 0.58), 0.18, 0.48, fc="#e7f6ff", ec="#1f4e79", lw=2))
            for yy in [0.45, 0.58, 0.71]:
                ax.arrow(0.16, yy, 0.25, 0, head_width=0.025, head_length=0.03, fc="#777777", ec="#777777")
                ax.arrow(0.60, yy, 0.20, (0.58 - yy) * 0.3, head_width=0.025, head_length=0.03,
                         fc="#7aa6d8", ec="#7aa6d8")
        elif kind == "array":
            ax.plot([0.18, 0.78], [0.50, 0.50], lw=2, color="#333333")
            for i, x in enumerate([0.26, 0.38, 0.50, 0.62, 0.74]):
                ax.plot([x, x], [0.34 + i * 0.02, 0.72 - i * 0.02], lw=3, color="#1f4e79")
            ax.arrow(0.80, 0.50, 0.12, 0, head_width=0.04, head_length=0.04, fc="#7aa6d8", ec="#7aa6d8")
        elif kind == "microstrip":
            ax.add_patch(Rectangle((0.25, 0.36), 0.5, 0.08, fc="#c9b18f", ec="#8a6f4d", lw=1.5))
            ax.add_patch(Rectangle((0.36, 0.53), 0.28, 0.16, fc="#1f4e79", ec="#0b2942", lw=2))
            ax.plot([0.50, 0.50], [0.44, 0.53], lw=2, color="#333333")
            ax.add_patch(Circle((0.72, 0.61), 0.08, fill=False, ec="#1f4e79", lw=2))
        ax.text(0.5, 0.18, title, ha="center", va="center", fontweight="bold", fontsize=12)
        ax.text(0.5, 0.06, caption, ha="center", va="center", fontsize=10, color="#333333")
    fig.tight_layout(rect=[0, 0, 1, 0.95])
    save(fig, "04_antenna_types_grid.png")


def draw_05_radiation_patterns():
    theta = np.linspace(0, 2 * np.pi, 720)
    fig, axes = plt.subplots(1, 3, figsize=(16, 5.8), subplot_kw={"projection": "polar"})
    fig.suptitle("Antenna Radiation Patterns", fontsize=18, fontweight="bold")
    data = [
        ("Isotropic", np.ones_like(theta), "radiates equally\nin all directions"),
        ("Omnidirectional", 0.82 + 0.18 * np.cos(theta) ** 2, "equal power in all\nhorizontal directions\n(e.g. Wi-Fi router)"),
        ("Directional", np.clip(np.cos(theta), 0, None) ** 8 + 0.12 * (np.clip(np.cos(theta - np.pi), 0, None) ** 3),
         "focused power in one\ndirection\n(e.g. rooftop TV antenna)"),
    ]
    for ax, (title, r, label) in zip(axes, data):
        ax.plot(theta, r, lw=3, color="#0b5cad")
        ax.fill(theta, r, color="#0b5cad", alpha=0.15)
        ax.set_title(title, pad=18, fontweight="bold")
        ax.set_rticks([0.5, 1.0])
        ax.set_rlabel_position(135)
        ax.grid(True, alpha=0.55)
        ax.text(0.5, -0.18, label, transform=ax.transAxes, ha="center", va="top", fontsize=11)
    fig.tight_layout(rect=[0, 0.08, 1, 0.92])
    save(fig, "05_antenna_radiation_patterns.png")


def topology_nodes_circle(n=5, center=(0.5, 0.5), radius=0.28, start=math.pi / 2):
    return [(center[0] + radius * math.cos(start + 2 * math.pi * i / n),
             center[1] + radius * math.sin(start + 2 * math.pi * i / n)) for i in range(n)]


def draw_node(ax, xy, label=None, fc="#eef5ff"):
    ax.add_patch(Circle(xy, 0.045, fc=fc, ec="#1f4e79", lw=1.6, zorder=3))
    if label:
        ax.text(*xy, label, ha="center", va="center", fontsize=9, zorder=4)


def draw_06_topologies():
    fig, axes = plt.subplots(2, 3, figsize=(15, 9))
    fig.suptitle("Network Topologies", fontsize=18, fontweight="bold", y=0.98)
    names = ["Star", "Bus", "Ring", "Mesh", "Hybrid", "Legend"]
    for ax, name in zip(axes.flat, names):
        clean_axis(ax, (0, 1), (0, 1))
        ax.set_title(name, fontweight="bold", pad=8)
    ax = axes.flat[0]
    center = (0.5, 0.5)
    outer = topology_nodes_circle(5, center, 0.29)
    draw_node(ax, center, "Hub", fc="#ffe9c7")
    for p in outer:
        ax.plot([center[0], p[0]], [center[1], p[1]], color="#555555", lw=1.8)
        draw_node(ax, p)

    ax = axes.flat[1]
    ax.plot([0.18, 0.82], [0.5, 0.5], color="#333333", lw=3)
    for x in np.linspace(0.24, 0.76, 5):
        ax.plot([x, x], [0.5, 0.36], color="#555555", lw=1.8)
        draw_node(ax, (x, 0.31))

    ax = axes.flat[2]
    pts = topology_nodes_circle(5, (0.5, 0.5), 0.29)
    for i in range(5):
        ax.plot([pts[i][0], pts[(i + 1) % 5][0]], [pts[i][1], pts[(i + 1) % 5][1]], color="#555555", lw=1.8)
    for p in pts:
        draw_node(ax, p)

    ax = axes.flat[3]
    pts = topology_nodes_circle(5, (0.5, 0.5), 0.29)
    for i in range(5):
        for j in range(i + 1, 5):
            ax.plot([pts[i][0], pts[j][0]], [pts[i][1], pts[j][1]], color="#777777", lw=1.2)
    for p in pts:
        draw_node(ax, p)

    ax = axes.flat[4]
    centers = [(0.32, 0.55), (0.68, 0.55)]
    ax.plot([0.32, 0.68], [0.27, 0.27], color="#333333", lw=3)
    for c in centers:
        draw_node(ax, c, "Hub", fc="#ffe9c7")
        ax.plot([c[0], c[0]], [c[1] - 0.045, 0.27], color="#555555", lw=1.5)
        for angle in [math.pi * 0.25, math.pi * 0.75, math.pi * 1.15]:
            p = (c[0] + 0.17 * math.cos(angle), c[1] + 0.17 * math.sin(angle))
            ax.plot([c[0], p[0]], [c[1], p[1]], color="#555555", lw=1.6)
            draw_node(ax, p)

    ax = axes.flat[5]
    ax.axis("off")
    ax.text(0.5, 0.58, "Legend", ha="center", va="center", fontsize=14, fontweight="bold")
    ax.plot([0.27, 0.47], [0.42, 0.42], color="#555555", lw=1.8)
    draw_node(ax, (0.22, 0.42))
    draw_node(ax, (0.52, 0.42))
    ax.text(0.63, 0.42, "link between nodes", va="center", fontsize=11)
    fig.tight_layout(rect=[0, 0, 1, 0.95])
    save(fig, "06_network_topologies.png")


def draw_07_sine_wave():
    t = np.linspace(0, 2, 600)
    y = np.sin(2 * np.pi * t)
    fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(12, 8), gridspec_kw={"height_ratios": [2, 1]})
    fig.suptitle("Sine Wave Anatomy", fontsize=18, fontweight="bold")
    ax1.plot(t, y, color="#0b5cad", lw=2.8)
    ax1.axhline(0, color="#333333", lw=1)
    ax1.axvline(0, color="#777777", lw=1, ls="--")
    ax1.plot([0], [0], "o", color="#0b5cad")
    ax1.set_xlim(0, 2)
    ax1.set_ylim(-1.35, 1.35)
    ax1.set_xlabel("Time")
    ax1.set_ylabel("Amplitude")
    ax1.grid(True, alpha=0.25)
    ax1.annotate("Peak amplitude (A)", xy=(0.25, 1), xytext=(0.55, 1.22),
                 arrowprops=dict(arrowstyle="->", lw=1.6), fontsize=12)
    ax1.annotate("", xy=(0.00, -1.13), xytext=(1.00, -1.13),
                 arrowprops=dict(arrowstyle="<->", lw=1.8, color="#a33"))
    ax1.text(0.5, -1.23, "Period (T) -- time for 1 cycle", ha="center", va="top",
             color="#a33", fontsize=12)
    ax1.annotate("zero crossing\nrising at t = 0", xy=(0, 0), xytext=(0.18, -0.55),
                 arrowprops=dict(arrowstyle="->", lw=1.4), fontsize=11)

    phases = [(0, "0 deg", "#0b5cad"), (np.pi / 2, "90 deg", "#c04b2b"), (np.pi, "180 deg", "#2f7d32")]
    for phase, label, color in phases:
        ax2.plot(t, np.sin(2 * np.pi * t + phase), lw=2, label=label, color=color)
    ax2.set_xlim(0, 2)
    ax2.set_ylim(-1.25, 1.25)
    ax2.set_xlabel("Time")
    ax2.set_ylabel("Amplitude")
    ax2.set_title("Same amplitude and frequency, different phase", fontsize=13)
    ax2.grid(True, alpha=0.25)
    ax2.legend(loc="upper right", ncol=3)
    fig.tight_layout(rect=[0, 0, 1, 0.94])
    save(fig, "07_sine_wave_anatomy.png")


def draw_08_time_frequency():
    t = np.linspace(0, 1, 500)
    f0 = 5
    y = np.sin(2 * np.pi * f0 * t)
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 5.5))
    fig.suptitle("A single sine wave: time domain vs frequency domain", fontsize=18, fontweight="bold")
    ax1.plot(t, y, color="#0b5cad", lw=2.5)
    ax1.set_title("Time domain")
    ax1.set_xlabel("Time (s)")
    ax1.set_ylabel("Amplitude")
    ax1.grid(True, alpha=0.25)
    markerline, stemlines, baseline = ax2.stem([f0], [1], basefmt=" ")
    plt.setp(stemlines, color="#c04b2b", linewidth=3)
    plt.setp(markerline, marker="o", markersize=8, markerfacecolor="#c04b2b", markeredgecolor="#c04b2b")
    ax2.set_xlim(0, 10)
    ax2.set_ylim(0, 1.2)
    ax2.set_title("Frequency domain")
    ax2.set_xlabel("Frequency (Hz)")
    ax2.set_ylabel("Amplitude")
    ax2.grid(True, axis="x", alpha=0.25)
    ax2.annotate("one frequency component", xy=(f0, 1), xytext=(6.4, 0.86),
                 arrowprops=dict(arrowstyle="->", lw=1.4), fontsize=11)
    fig.tight_layout(rect=[0, 0, 1, 0.92])
    save(fig, "08_time_vs_frequency_domain.png")


def draw_09_bandwidth():
    freqs = np.array([100, 300, 500, 700, 900])
    amps = np.full_like(freqs, 10)
    fig, ax = plt.subplots(figsize=(11, 6))
    ax.set_title("Bandwidth in a Frequency Spectrum", pad=14, fontweight="bold")
    markerline, stemlines, baseline = ax.stem(freqs, amps, basefmt=" ")
    plt.setp(stemlines, color="#0b5cad", linewidth=3)
    plt.setp(markerline, marker="o", markersize=8, markerfacecolor="#0b5cad", markeredgecolor="#0b5cad")
    ax.set_xlim(0, 1000)
    ax.set_ylim(0, 12.5)
    ax.set_xlabel("Frequency (Hz)")
    ax.set_ylabel("Amplitude (V)")
    ax.grid(True, axis="x", alpha=0.25)
    ax.annotate("", xy=(100, 11.2), xytext=(900, 11.2),
                arrowprops=dict(arrowstyle="<->", lw=2, color="#a33"))
    ax.text(500, 11.45, "Bandwidth B = 900 - 100 = 800 Hz", ha="center", va="bottom",
            color="#a33", fontsize=12, fontweight="bold")
    save(fig, "09_bandwidth_spectrum.png")


def draw_10_number_systems():
    fig, ax = plt.subplots(figsize=(10, 8))
    clean_axis(ax, (0, 1), (0, 1))
    ax.set_title("Number Systems Conversion Chart", pad=16, fontweight="bold")
    boxes = {
        "Decimal\n(base 10)": (0.38, 0.76),
        "Binary\n(base 2)": (0.08, 0.42),
        "Hexadecimal\n(base 16)": (0.68, 0.42),
        "Octal\n(base 8)": (0.38, 0.08),
    }
    w, h = 0.24, 0.13
    centers = {}
    patches = {}
    for label, xy in boxes.items():
        patch = add_box(ax, xy, w, h, label, fc="#f5f8ff", ec="#1f4e79")
        centers[label] = (xy[0] + w / 2, xy[1] + h / 2)
        patches[label] = patch
    pairs = [
        ("Decimal\n(base 10)", "Binary\n(base 2)", "divide/multiply by 2", (-0.04, 0.03)),
        ("Decimal\n(base 10)", "Hexadecimal\n(base 16)", None, (0, 0)),
        ("Decimal\n(base 10)", "Octal\n(base 8)", None, (0, 0)),
        ("Binary\n(base 2)", "Hexadecimal\n(base 16)", "group bits in 4s", (0, 0.06)),
        ("Binary\n(base 2)", "Octal\n(base 8)", "group bits in 3s", (-0.05, -0.02)),
        ("Hexadecimal\n(base 16)", "Octal\n(base 8)", None, (0, 0)),
    ]
    for a, b, label, offset in pairs:
        add_double_arrow(ax, centers[a], centers[b], label, offset, ms=16, lw=1.5,
                          patchA=patches[a], patchB=patches[b])
    save(fig, "10_number_systems_conversion_chart.png")


def draw_11_multimedia():
    fig, ax = plt.subplots(figsize=(11, 9))
    clean_axis(ax, (0, 1), (0, 1))
    ax.set_title("Elements of Multimedia", pad=16, fontweight="bold")
    center = (0.5, 0.5)
    ax.add_patch(Circle(center, 0.13, fc="#1f4e79", ec="#0b2942", lw=2))
    ax.text(*center, "MULTIMEDIA", ha="center", va="center", color="white",
            fontsize=14, fontweight="bold")
    items = [
        ("Text\nhuman-readable\ncharacters", 90),
        ("Video\nmoving visual\nimages", 18),
        ("Audio\nrecorded/reproduced\nsound", -54),
        ("Animation\nstill images ->\nmotion", -126),
        ("Images/Graphics\nstill visual\ndepiction", 162),
    ]
    for text, deg in items:
        rad = math.radians(deg)
        p = (0.5 + 0.34 * math.cos(rad), 0.5 + 0.34 * math.sin(rad))
        ax.plot([center[0], p[0]], [center[1], p[1]], color="#555555", lw=1.8, zorder=1)
        ax.add_patch(Circle(p, 0.115, fc="#eef5ff", ec="#1f4e79", lw=2, zorder=2))
        ax.text(*p, text, ha="center", va="center", fontsize=10.5, zorder=3)
    save(fig, "11_multimedia_elements.png")


def main():
    OUT_DIR.mkdir(exist_ok=True)
    draw_01_timeline()
    draw_02_telecom_system()
    draw_03_data_comm_circuit()
    draw_04_antenna_grid()
    draw_05_radiation_patterns()
    draw_06_topologies()
    draw_07_sine_wave()
    draw_08_time_frequency()
    draw_09_bandwidth()
    draw_10_number_systems()
    draw_11_multimedia()


if __name__ == "__main__":
    main()
