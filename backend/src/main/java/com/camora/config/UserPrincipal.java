package com.camora.config;

import com.camora.model.Role;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class UserPrincipal implements UserDetails {

    private final Long numericId;
    private final String usuarioCpf;
    private final String nome;
    private final String email;
    private final String senha;
    private final Role role;

    private UserPrincipal(Long numericId, String usuarioCpf, String nome, String email, String senha, Role role) {
        this.numericId = numericId;
        this.usuarioCpf = usuarioCpf;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.role = role;
    }

    public static UserPrincipal forUsuario(String cpf, String nome, String email, String senha) {
        return new UserPrincipal(null, cpf, nome, email, senha, Role.ROLE_USER);
    }

    public static UserPrincipal forProdutor(Long id, String nome, String email, String senha) {
        return new UserPrincipal(id, null, nome, email, senha, Role.ROLE_PRODUCER);
    }

    public static UserPrincipal forOng(Long id, String nome, String email, String senha) {
        return new UserPrincipal(id, null, nome, email, senha, Role.ROLE_ONG);
    }

    public Long getNumericId() {
        if (numericId == null) {
            throw new IllegalStateException("Perfil atual não possui ID numérico: " + role);
        }
        return numericId;
    }

    public String getUsuarioCpf() {
        if (usuarioCpf == null) {
            throw new IllegalStateException("Perfil atual não possui CPF de usuário: " + role);
        }
        return usuarioCpf;
    }

    public Object getSubjectId() {
        return role == Role.ROLE_USER ? usuarioCpf : numericId;
    }

    public String getNome() { return nome; }
    public String getEmail() { return email; }
    public Role getRole() { return role; }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role.name()));
    }

    @Override
    public String getPassword() { return senha; }

    @Override
    public String getUsername() { return email; }

    @Override
    public boolean isAccountNonExpired() { return true; }

    @Override
    public boolean isAccountNonLocked() { return true; }

    @Override
    public boolean isCredentialsNonExpired() { return true; }

    @Override
    public boolean isEnabled() { return true; }
}
