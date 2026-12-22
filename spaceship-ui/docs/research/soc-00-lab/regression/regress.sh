set -eu
python3 vectors.py
iverilog -g2012 -o rtl sensor_fifo.sv compare.sv
vvp rtl
iverilog -g2012 -o net gates.v compare.sv
vvp net
