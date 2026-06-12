package com.login.demo.controller;

import com.login.demo.entity.Usuario;
import com.login.demo.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "*") // Permite la conexión con React
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    // Listar todos
    @GetMapping
    public List<Usuario> listar() {
        return usuarioService.listarTodos();
    }

    // Buscar uno por ID
    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscarPorId(@PathVariable Long id) {
        Optional<Usuario> usuario = usuarioService.buscarPorId(id);
        return usuario.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Crear nuevo usuario
    @PostMapping
    public Usuario crear(@RequestBody Usuario usuario) {
        return usuarioService.guardar(usuario);
    }

    // Editar usuario existente
    @PutMapping("/{id}")
    public ResponseEntity<Usuario> actualizar(@PathVariable Long id, @RequestBody Usuario usuarioDetalles) {
        Optional<Usuario> oUsuario = usuarioService.buscarPorId(id);
        if (oUsuario.isPresent()) {
            Usuario usuarioExistente = oUsuario.get();
            usuarioExistente.setUsername(usuarioDetalles.getUsername());
            usuarioExistente.setPassword(usuarioDetalles.getPassword());
            usuarioExistente.setNombre(usuarioDetalles.getNombre());
            usuarioExistente.setEmail(usuarioDetalles.getEmail());
            usuarioExistente.setRol(usuarioDetalles.getRol());
            
            Usuario usuarioActualizado = usuarioService.guardar(usuarioExistente);
            return ResponseEntity.ok(usuarioActualizado);
        }
        return ResponseEntity.notFound().build();
    }

    // Eliminar usuario
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        Optional<Usuario> usuario = usuarioService.buscarPorId(id);
        if (usuario.isPresent()) {
            usuarioService.eliminar(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}