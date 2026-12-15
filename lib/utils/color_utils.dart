import 'package:flutter/material.dart';

Color parseHexColor(String? hex, Color fallback) {
  if (hex == null || hex.trim().isEmpty) return fallback;
  var clean = hex.trim().replaceFirst('#', '');
  if (clean.length == 6) {
    clean = 'FF$clean';
  }
  final parsed = int.tryParse(clean, radix: 16);
  return parsed != null ? Color(parsed) : fallback;
}
