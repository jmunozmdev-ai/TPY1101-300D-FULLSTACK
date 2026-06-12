package com.login.demo.service;

import com.login.demo.entity.Usuario;
import com.login.demo.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    // --- LÓGICA DE REQUERIMIENTO 1: LOGIN ---
    public Usuario login(String username, String password) {
        Optional<Usuario> oUsuario = usuarioRepository.findByUsername(username);
        if (oUsuario.isPresent()) {
            Usuario usuario = oUsuario.get();
            // Verificación simple de contraseña (texto plano por simplicidad del examen)
            if (usuario.getPassword().equals(password)) {
                return usuario;
            }
        }
        return null; // Credenciales inválidas
    }

    // --- LÓGICA DE REQUERIMIENTO 2: MANTENEDOR (CRUD) ---
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> buscarPorId(Long id) {
        return usuarioRepository.findById(id);
    }

    public Usuario guardar(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    public void eliminar(Long id) {
        usuarioRepository.deleteById(id);
    }
}